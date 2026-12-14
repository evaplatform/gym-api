import { IRoutePoint } from "./IExerciseHistory";

export interface IRouteChunkPayload {
  chunk: IRoutePoint[];
  chunkIndex: number;
  totalChunks: number;
}