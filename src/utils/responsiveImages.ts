interface ImageDimensions {
  width: number;
  height: number;
}

const imageDimensions: Record<string, ImageDimensions> = {
  '/images/basilica.jpg': { width: 1800, height: 1350 },
  '/images/cathedral.jpg': { width: 1800, height: 1350 },
  '/images/cebu-city-hall.jpg': { width: 1800, height: 1350 },
  '/images/colon-street.jpg': { width: 1800, height: 1350 },
  '/images/fiesta-senor.jpg': { width: 1000, height: 667 },
  '/images/fort-san-pedro.jpg': { width: 1349, height: 1800 },
  '/images/gabii.jpg': { width: 1800, height: 1015 },
  '/images/magellan-cross.jpg': { width: 1013, height: 1800 },
  '/images/sinulog.jpg': { width: 1200, height: 1800 },
  '/images/yap-sandiego.jpg': { width: 1351, height: 1800 },
};

const responsiveWidths = [480, 800, 1200, 1600];

export function getResponsiveImage(src: string) {
  const dimensions = imageDimensions[src];
  if (!dimensions) throw new Error(`No responsive image metadata is defined for "${src}".`);

  const basePath = src.replace(/\.jpg$/i, '');
  const candidates = responsiveWidths
    .filter((width) => width < dimensions.width)
    .map((width) => `${basePath}-${width}.webp ${width}w`);
  candidates.push(`${basePath}.webp ${dimensions.width}w`);

  return {
    ...dimensions,
    srcSet: candidates.join(', '),
  };
}
