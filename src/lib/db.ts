import { DatabaseSync } from 'node:sqlite';
import path from 'node:path';
import { env } from '@/src/lib/env';
import { logger } from '@/src/lib/logger';
import type { Entry } from '@/types/api';

let database: DatabaseSync | undefined;

function getDatabase() {
  if (!database) {
    const databasePath = path.resolve(process.cwd(), env.DATABASE_PATH);

    database = new DatabaseSync(databasePath, {
      readOnly: true,
    });

    database.exec('PRAGMA query_only = ON');
  }

  return database;
}

export function findWord(word: string) {
  const started = performance.now();

  const statement = getDatabase().prepare(`
    SELECT word, wordtype, definition
    FROM entries
    WHERE word = ? COLLATE NOCASE
    ORDER BY wordtype, definition
  `);

  const rows = statement.all(word) as Entry[];

  logger.info(
    {
      operation: 'find_word',
      word,
      resultCount: rows.length,
      durationMs: Math.round(performance.now() - started),
    },
    'Dictionary lookup completed',
  );

  return rows;
}

export function searchWords(input: {
  search?: string | undefined;
  wordtype?: string | undefined;
  page: number;
  limit: number;
  sort: 'word' | 'wordtype';
  order: 'asc' | 'desc';
}) {
  const started = performance.now();
  const where: string[] = [];
  const values: (string | number)[] = [];

  if (input.search) {
    where.push("word LIKE ? ESCAPE '\\'");
    values.push(`${input.search.replace(/[\\%_]/g, '\\$&')}%`);
  }

  if (input.wordtype) {
    where.push('wordtype = ?');
    values.push(input.wordtype);
  }

  const condition = where.length ? `WHERE ${where.join(' AND ')}` : '';
  const direction = input.order === 'desc' ? 'DESC' : 'ASC';
  const sortColumn = input.sort === 'wordtype' ? 'wordtype' : 'word';
  const offset = (input.page - 1) * input.limit;

  const db = getDatabase();

  const totalStatement = db.prepare(`
    SELECT COUNT(*) AS count
    FROM entries
    ${condition}
  `);

  const totalRow = totalStatement.get(...values) as { count: number };

  const rowsStatement = db.prepare(`
    SELECT word, wordtype, definition
    FROM entries
    ${condition}
    ORDER BY ${sortColumn} ${direction}, word ASC
    LIMIT ? OFFSET ?
  `);

  const rows = rowsStatement.all(...values, input.limit, offset) as Entry[];

  logger.info(
    {
      operation: 'search_words',
      search: input.search,
      wordtype: input.wordtype,
      page: input.page,
      limit: input.limit,
      resultCount: rows.length,
      total: totalRow.count,
      durationMs: Math.round(performance.now() - started),
    },
    'Dictionary search completed',
  );

  return {
    rows,
    total: totalRow.count,
  };
}

export function randomWord() {
  const started = performance.now();

  const statement = getDatabase().prepare(`
    SELECT word, wordtype, definition
    FROM entries
    ORDER BY RANDOM()
    LIMIT 1
  `);

  const row = statement.get() as Entry | undefined;

  logger.info(
    {
      operation: 'random_word',
      found: Boolean(row),
      durationMs: Math.round(performance.now() - started),
    },
    'Random dictionary lookup completed',
  );

  return row;
}

export function stats() {
  const db = getDatabase();

  const entries = db
    .prepare(
      `
    SELECT COUNT(*) AS count
    FROM entries
  `,
    )
    .get() as { count: number };

  const words = db
    .prepare(
      `
    SELECT COUNT(DISTINCT word) AS count
    FROM entries
  `,
    )
    .get() as { count: number };

  const wordTypes = db
    .prepare(
      `
    SELECT COUNT(DISTINCT wordtype) AS count
    FROM entries
  `,
    )
    .get() as { count: number };

  return {
    entries: entries.count,
    words: words.count,
    wordTypes: wordTypes.count,
  };
}
