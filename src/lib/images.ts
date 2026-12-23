import data from "@/data/images.json";

export type ImageKey = keyof typeof data;

export type ImageRecord = {
  src: string;
  w: number;
  h: number;
  /** Average colour, shown while the photograph loads. */
  bg: string;
  alt: string;
  /** photo = real photograph; concept = generated design reference; render = generated texture. */
  kind: string;
  by?: string;
  from?: string;
  lic?: string;
};

export const images = data as Record<ImageKey, ImageRecord>;

export const getImage = (key: ImageKey): ImageRecord => images[key];
