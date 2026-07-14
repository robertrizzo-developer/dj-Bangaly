import { createTravelScene } from "./travelScene"
import type { TravelSceneState } from "./travelScene"

export type SceneState = {
  travel: TravelSceneState
}

export function createSceneState(
  width: number,
  height: number,
  colorCount: number,
  seed: string,
): SceneState {
  return {
    travel: createTravelScene(width, height, colorCount, seed),
  }
}
