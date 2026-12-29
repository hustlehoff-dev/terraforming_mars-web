import {TerrainRaster, TerrainRasterJob, TerrainRasterResult} from './TerrainRaster';

const worker = self as unknown as {
  onmessage: (event: MessageEvent<TerrainRasterJob>) => void;
  postMessage: (result: TerrainRasterResult, transfer: Array<ArrayBuffer>) => void;
};
let raster: TerrainRaster | undefined;
worker.onmessage = ({data}) => {
  raster ??= new TerrainRaster(data);
  const pixels = raster.draw(data);
  worker.postMessage({revision: data.revision, pixels}, [pixels.buffer as ArrayBuffer]);
};
