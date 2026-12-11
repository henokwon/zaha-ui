'use client';
import { useEffect, useState } from 'react';
import { Button, Dialog } from '../../packages/zaha-ui/src/index';

export default function DialogDemo() {
  const [open, setOpen] = useState(false);
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  return <><Button disabled={!ready} onClick={() => setOpen(true)}>Open dialog <span aria-hidden="true">↗</span></Button><Dialog open={open} onOpenChange={setOpen} title="Make room for ideas." description="A little space to focus on what matters."><p>Use this surface for a focused moment in your experience.</p><Button onClick={() => setOpen(false)}>Sounds good <span aria-hidden="true">↗</span></Button></Dialog></>;
}