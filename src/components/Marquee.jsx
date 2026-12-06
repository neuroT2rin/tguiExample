import React from 'react';
import { UiMark } from './Icons';

const items = [
  'Button',
  'Cell',
  'Modal',
  'Snackbar',
  'SegmentedControl',
  'Avatar',
  'Switch',
  'List',
  'Banner',
  'Slider',
  'TabsList',
  'Progress',
  'Input',
  'Badge',
  'Card',
  'Spinner',
];

export default function Marquee() {
  const row = [...items, ...items];
  return (
    <div className="marquee" aria-label="Компоненты библиотеки">
      <div className="marquee-track">
        {row.map((item, index) => (
          <span className="marquee-item" key={`${item}-${index}`} aria-hidden={index >= items.length}>
            <span>{item}</span>
            <UiMark size={12} />
          </span>
        ))}
      </div>
    </div>
  );
}
