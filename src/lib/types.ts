export type Scene = {
  id: string;
  number: string;
  description: string;
  time: string;
};

export type Cast = {
  id: string;
  name: string;
  character: string;
  callTime: string;
};

export type CallSheet = {
  date: string;
  location: string;
  generalCall: string;
  scenes: Scene[];
  cast: Cast[];
};

export const emptySheet: CallSheet = {
  date: "",
  location: "",
  generalCall: "",
  scenes: [],
  cast: [],
};
