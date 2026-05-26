interface PointEvent {
  clientX: number;
  clientY: number;
}

export function getResizeEdge(
  e: PointEvent,
  element: HTMLElement,
  edgeSize: number = 10
): string {
  const rect = element.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;

  let edge = '';
  if (x <= edgeSize) edge += 'left';
  if (x >= rect.width - edgeSize) edge += 'right';
  if (y <= edgeSize) edge += 'top';
  if (y >= rect.height - edgeSize) edge += 'bottom';

  return edge;
}

export function getResizeCursor(edge: string): string {
  if (edge === 'left' || edge === 'right') return 'ew-resize';
  if (edge === 'top' || edge === 'bottom') return 'ns-resize';
  if (edge === 'topleft' || edge === 'bottomright') return 'nwse-resize';
  if (edge === 'topright' || edge === 'bottomleft') return 'nesw-resize';
  return 'default';
}
