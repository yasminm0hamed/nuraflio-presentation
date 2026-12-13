import { useEffect, useState } from 'react';

/** <img> that swaps to a local fallback if the primary source fails to load. */
export default function FallbackImage({ src, fallback, alt = '', ...rest }) {
  const [failed, setFailed] = useState(false);
  useEffect(() => setFailed(false), [src]);
  return (
    <img
      src={failed && fallback ? fallback : src}
      alt={alt}
      onError={() => fallback && !failed && setFailed(true)}
      decoding="async"
      {...rest}
    />
  );
}
