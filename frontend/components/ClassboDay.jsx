'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';

function AppShot({ src }) {
  return <Image src={src} alt="" width={424} height={880} sizes="300px" />;
}

function Notice({ title, text }) {
  return (
    <div className="day-notice">
      <b>{title}</b>
      <span>{text}</span>
    </div>
  );
}

/** Sample screens for the four moments in products.js, in the same order. */
const SCREENS = [
  <>
    <AppShot src="/images/products/classbo-app-home.webp" />
    <Notice title="Class starts soon" text="Maths, Class 10. Homework is due today." />
  </>,
  <div className="day-card">
    <p>Chapter test: Triangles</p>
    <h5>The angles of a triangle add up to</h5>
    <ul>
      <li>90°</li>
      <li className="is-right">180°</li>
      <li>360°</li>
    </ul>
    <p className="day-score">
      <b>9 / 10</b> Marked straight away
    </p>
  </div>,
  <div className="day-card">
    <p>Fee receipt</p>
    <h5>Payment received</h5>
    <dl>
      <div>
        <dt>Course</dt>
        <dd>Class 10 Maths</dd>
      </div>
      <div>
        <dt>Paid by</dt>
        <dd>UPI</dd>
      </div>
      <div>
        <dt>Balance</dt>
        <dd>Nothing due</dd>
      </div>
    </dl>
    <p className="day-score">
      <b>PDF</b> Receipt with your logo
    </p>
  </div>,
  <>
    <AppShot src="/images/products/classbo-app-sessions.webp" />
    <Notice title="Your class is live" text="Tap to join on Zoom, Google Meet or in the app." />
  </>,
];

/**
 * A day with Classbo. On wide screens the phone stays put while the hours scroll past;
 * on small screens the hours are cards to swipe. Without JavaScript the first hour shows.
 */
export default function ClassboDay({ items, headingLevel: Heading = 'h4', children }) {
  const trackRef = useRef(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const track = trackRef.current;
    const hours = [...track.querySelectorAll('.day-hour')];
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(hours.indexOf(e.target))),
      { rootMargin: '-50% 0px -50% 0px' }
    );
    const wide = window.matchMedia('(min-width: 961px)');
    const watch = () => {
      observer.disconnect();
      if (wide.matches) hours.forEach((h) => observer.observe(h));
    };
    const onSwipe = () => {
      if (wide.matches) return;
      const step = track.scrollWidth / hours.length;
      setActive(Math.min(hours.length - 1, Math.round(track.scrollLeft / step)));
    };
    watch();
    wide.addEventListener('change', watch);
    track.addEventListener('scroll', onSwipe, { passive: true });
    return () => {
      observer.disconnect();
      wide.removeEventListener('change', watch);
      track.removeEventListener('scroll', onSwipe);
    };
  }, []);

  return (
    <div className="day" data-hour={active}>
      <div className="day-sky" aria-hidden="true">
        <i className="day-sun" />
      </div>
      <div className="wrap">
        {children}
        <div className="day-track" ref={trackRef} role="group" aria-label="A day with Classbo, hour by hour" tabIndex={0}>
          {items.map((item, i) => (
            <div key={item.title} className="day-step">
              <div className={`day-hour${i === active ? ' is-now' : ''}`}>
                <Heading>{item.title}</Heading>
                <p>{item.text}</p>
              </div>
              <div className={`phone day-phone${i === active ? ' is-now' : ''}`} aria-hidden="true">
                {SCREENS[i]}
              </div>
            </div>
          ))}
        </div>
        <p className="day-note">Example screens with sample data.</p>
      </div>
    </div>
  );
}
