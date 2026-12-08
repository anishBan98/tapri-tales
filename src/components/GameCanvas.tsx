import { useEffect, useRef } from 'react';

interface Props { campaignId: string; phase: string }

export default function GameCanvas({ campaignId, phase }: Props) {
  const host = useRef<HTMLDivElement>(null);
  const gameRef = useRef<import('phaser').Game | null>(null);
  useEffect(() => {
    if (!host.current) return;
    let disposed = false;
    let game: import('phaser').Game | undefined;
    void Promise.all([import('phaser'), import('../game/rendering/TapriScene')]).then(([PhaserModule, sceneModule]) => {
      if (disposed || !host.current) return;
      const Phaser = PhaserModule.default;
      game = new Phaser.Game({
        type: Phaser.CANVAS,
        parent: host.current,
        width: 900,
        height: 390,
        backgroundColor: '#e8cda2',
        scale: { mode: Phaser.Scale.RESIZE, autoCenter: Phaser.Scale.CENTER_BOTH },
        scene: [sceneModule.TapriScene],
        render: { antialias: true, pixelArt: false },
      });
      game.registry.set('campaignId', campaignId);
      game.registry.set('phase', phase);
      gameRef.current = game;
    }).catch(() => {
      if (host.current) host.current.setAttribute('data-scene-error', 'true');
    });
    return () => { disposed = true; game?.destroy(true); gameRef.current = null; };
  }, []);
  useEffect(() => {
    const game = gameRef.current;
    if (!game) return;
    game.registry.set('campaignId', campaignId);
    game.registry.set('phase', phase);
    const scene = game.scene.getScene('TapriScene');
    if (scene?.sys.isActive()) scene.events.emit('context-update', { campaignId, phase });
  }, [campaignId, phase]);
  return <div className="game-canvas" ref={host} aria-label="Illustrated Lakshmi Tea Stall scene" />;
}
