'use client';

import { useMemo, useState } from 'react';

export default function SitePreview({ url, image, title = '' }) {
  const [i, setI] = useState(0);

  const sources = useMemo(() => {
    if (image) return [image];
    if (!url || url === '#') return [];
    return [
      `https://image.thum.io/get/width/1000/crop/700/noanimate/${url}`,
      `https://s.wordpress.com/mshots/v1/${encodeURIComponent(url)}?w=1000&h=700`,
    ];
  }, [image, url]);

  const next = () => setI((n) => n + 1);

  if (i >= sources.length) {
    return (
      <span className="winitial" aria-hidden="true">
        {(title || '?').charAt(0)}
      </span>
    );
  }

  return (
    <img
      key={sources[i]}
      src={sources[i]}
      alt={`Preview of ${title}`}
      loading="lazy"
      draggable="false"
      onError={next}
      onLoad={(e) => {
        // tiny image = the service's "still loading" placeholder, try the next one
        if (e.currentTarget.naturalWidth < 200) next();
      }}
    />
  );
}