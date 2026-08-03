export type Entry = {
  word: string;
  wordtype: string;
  definition: string;
};

export type ApiError = {
  error: {
    code: string;
    message: string;
    action: string;
    requestId: string;
  };
};
