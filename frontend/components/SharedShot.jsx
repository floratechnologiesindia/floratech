import { ViewTransition } from 'react';

/** Two screenshots with the same `name` on different pages: one grows into the other when the page changes. */
export default function SharedShot({ name, children }) {
  return (
    <ViewTransition name={`shot-${name}`} share="shot" default="none">
      {children}
    </ViewTransition>
  );
}
