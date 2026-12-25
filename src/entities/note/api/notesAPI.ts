const URL = "http://localhost:3001/notes";

export interface INotes {
  id: number;
  title: string;
  isDone: boolean;
};

interface ServerError extends Error {
    status?: number;
}

const parseJson = <T>(response: Response): Promise<T> => {
  return response.json() as Promise<T>;
};

export type TNewNote = Omit<INotes, "id">;

const headers = {
  "Content-Type": "application/json",
};

const checkResponse = (response: Response): Response => {
  if (!response.ok) {
    const error = new Error(`Ошибка: ${response.status}`) as ServerError;
    error.status = response.status;
    throw error;
  }

  return response;
};

export const notesAPI = {
  getNotes: (): Promise<INotes[]> => {
    return fetch(URL)
      .then(checkResponse)
      .then(parseJson<INotes[]>);
  },

  getNoteById: (id: number): Promise<INotes> => {
    return fetch(`${URL}/${id}`)
      .then(checkResponse)
      .then(parseJson<INotes>);
  },

  addNote: (note: TNewNote): Promise<INotes> => {
    return fetch(URL, {
      method: "POST",
      headers,
      body: JSON.stringify(note),
    })
      .then(checkResponse)
      .then(parseJson<INotes>);
  },

  deleteNote: (id: number): Promise<Response> => {
    return fetch(`${URL}/${id}`, {
      method: "DELETE",
    }).then(checkResponse);
  },

  toggleNote: (id: number, isDone: boolean): Promise<INotes> => {
    return fetch(`${URL}/${id}`, {
      method: "PATCH",
      headers,
      body: JSON.stringify({ isDone }),
    }).then(checkResponse)
      .then(parseJson<INotes>);
  },

  updateNote: (id: number, newTitle: string): Promise<INotes> => {
    return fetch(`${URL}/${id}`, {
      method: "PATCH",
      headers,
      body: JSON.stringify({ title: newTitle }),
    })
      .then(checkResponse)
      .then(parseJson<INotes>);
  },
};


