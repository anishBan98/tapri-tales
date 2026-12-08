import Phaser from 'phaser';

const ASSETS = {
  environment: 'lakshmi-tapri-environment',
  cast: 'gulabganj-characters',
  rain: 'tapri-rain-streak',
};

type SceneContext = { campaignId?: string; phase?: string };

export class TapriScene extends Phaser.Scene {
  private rain?: Phaser.GameObjects.Particles.ParticleEmitter;
  private colorGrade?: Phaser.GameObjects.Rectangle;
  private reducedMotion = false;
  private sceneContext: Required<SceneContext> = { campaignId: '', phase: 'morning' };

  constructor() { super('TapriScene'); }

  preload() {
    this.load.image(ASSETS.environment, '/assets/gulabganj-stall.svg');
    this.load.image(ASSETS.cast, '/assets/gulabganj-characters.svg');
  }

  create() {
    const { width, height } = this.scale;
    this.reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (this.textures.exists(ASSETS.environment)) {
      const environment = this.add.image(width / 2, height / 2, ASSETS.environment);
      environment.setScale(Math.max(width / environment.width, height / environment.height)).setDepth(0);
      this.createForegroundCharacters(width, height, this.reducedMotion);
      if (!this.reducedMotion) this.createKettleSteam(width, height);
      this.createDustLight(width, height, this.reducedMotion);
    } else {
      this.createFallback(width, height);
    }

    this.createWeatherTexture();
    this.rain = this.add.particles(0, 0, ASSETS.rain, {
      x: { min: 0, max: width },
      y: -12,
      lifespan: { min: 650, max: 1050 },
      frequency: 38,
      quantity: 2,
      speedX: { min: -72, max: -28 },
      speedY: { min: 330, max: 500 },
      alpha: { start: 0.38, end: 0.04 },
      scale: { start: 0.8, end: 0.45 },
    }).setDepth(5).stop();

    this.colorGrade = this.add.rectangle(width / 2, height / 2, width, height, 0x263d50, 0).setDepth(6).setBlendMode(Phaser.BlendModes.MULTIPLY);
    this.createCaption(width, height);
    this.applyContext({ campaignId: this.game.registry.get('campaignId'), phase: this.game.registry.get('phase') });
    this.events.on('context-update', this.applyContext, this);

    this.input.on('pointerdown', this.onSceneTap, this);
    const restart = () => this.scene.restart();
    this.scale.on('resize', restart);
    this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => {
      this.scale.off('resize', restart);
      this.events.off('context-update', this.applyContext, this);
      this.input.off('pointerdown', this.onSceneTap, this);
    });
  }

  private createForegroundCharacters(width: number, height: number, reducedMotion: boolean) {
    if (!this.textures.exists(ASSETS.cast)) return;
    const cast = this.add.image(width / 2, height / 2, ASSETS.cast).setDisplaySize(width, height).setDepth(2);
    if (!reducedMotion) this.tweens.add({ targets: cast, y: cast.y - 1.3, duration: 2800, ease: 'Sine.InOut', yoyo: true, repeat: -1 });
  }

  private createKettleSteam(width: number, height: number) {
    const originX = width * 0.455;
    const originY = height * 0.45;
    for (let i = 0; i < 4; i += 1) {
      const wisp = this.add.ellipse(originX + i * 4, originY + (i % 2) * 4, 3, 12, 0xfff3dc, 0.38).setDepth(3);
      this.tweens.add({
        targets: wisp,
        y: originY - 20 - (i % 2) * 4,
        x: wisp.x + 4,
        alpha: 0,
        scaleX: 1.9,
        scaleY: 1.15,
        duration: 1850 + i * 220,
        delay: i * 390,
        repeat: -1,
        onRepeat: () => { wisp.setPosition(originX + i * 4, originY + (i % 2) * 4).setAlpha(0.38).setScale(1); },
      });
    }
  }

  private createDustLight(width: number, height: number, reducedMotion: boolean) {
    const motes = [[0.19, 0.36], [0.28, 0.52], [0.67, 0.27], [0.73, 0.42], [0.36, 0.26], [0.9, 0.5]];
    motes.forEach(([x, y], index) => {
      const mote = this.add.circle(width * x, height * y, index % 2 ? 1.5 : 2.2, 0xffefc8, 0.34).setDepth(4);
      if (!reducedMotion) this.tweens.add({ targets: mote, x: mote.x + (index % 2 ? -7 : 8), y: mote.y - 13, alpha: 0.06, duration: 2600 + index * 280, delay: index * 210, ease: 'Sine.InOut', yoyo: true, repeat: -1 });
    });
    const sunGlow = this.add.circle(width * 0.91, height * 0.16, Math.min(width, height) * 0.105, 0xffd98f, 0.085).setDepth(0.5).setBlendMode(Phaser.BlendModes.ADD);
    if (!reducedMotion) this.tweens.add({ targets: sunGlow, alpha: 0.14, scale: 1.08, duration: 4200, yoyo: true, repeat: -1, ease: 'Sine.InOut' });
  }

  private createWeatherTexture() {
    if (this.textures.exists(ASSETS.rain)) return;
    const graphics = this.make.graphics({ x: 0, y: 0 });
    graphics.fillStyle(0xd4e9ed, 0.72);
    graphics.fillRoundedRect(0, 0, 2, 12, 1);
    graphics.generateTexture(ASSETS.rain, 2, 12);
    graphics.destroy();
  }

  private createCaption(width: number, height: number) {
    const panel = this.add.graphics().setDepth(7);
    panel.fillStyle(0x30271f, 0.58);
    panel.fillRoundedRect(width * 0.35, height * 0.855, width * 0.3, height * 0.09, 10);
    this.add.text(width / 2, height * 0.9, 'GULABGANJ  ·  2001', {
      fontFamily: 'Georgia, serif',
      fontSize: `${Math.max(10, width * 0.014)}px`,
      color: '#fff2dc',
      letterSpacing: 3,
      shadow: { offsetX: 0, offsetY: 1, color: '#30271f', blur: 4, fill: true },
    }).setOrigin(0.5).setDepth(8);
  }

  private createFallback(width: number, height: number) {
    const graphics = this.add.graphics();
    graphics.fillGradientStyle(0xe8cda2, 0xe8cda2, 0xd9ad78, 0xd9ad78, 1);
    graphics.fillRect(0, 0, width, height);
    graphics.fillStyle(0x684632, 1);
    graphics.fillRoundedRect(width * 0.2, height * 0.18, width * 0.6, height * 0.62, 8);
    graphics.fillStyle(0x382c25, 1);
    graphics.fillRect(width * 0.28, height * 0.31, width * 0.44, height * 0.42);
    this.add.text(width / 2, height / 2, 'Lakshmi Tea Stall', { fontFamily: 'Georgia, serif', fontSize: '20px', color: '#f4e7cf' }).setOrigin(0.5);
  }

  private applyContext(context: SceneContext) {
    if (context.campaignId !== undefined) this.sceneContext.campaignId = context.campaignId;
    if (context.phase !== undefined) this.sceneContext.phase = context.phase;
    const raining = this.sceneContext.campaignId === 'baarish-bawaal' && !this.reducedMotion;
    if (this.rain) {
      this.rain.setVisible(raining);
      if (raining) this.rain.start();
      else this.rain.stop();
    }
    if (this.colorGrade) {
      const dusk = this.sceneContext.phase === 'closing' || this.sceneContext.phase === 'complete';
      this.colorGrade.setFillStyle(raining ? 0x41596a : 0x563e2c);
      this.tweens.killTweensOf(this.colorGrade);
      const alpha = raining ? 0.16 : dusk ? 0.2 : 0;
      if (this.reducedMotion) this.colorGrade.setAlpha(alpha);
      else this.tweens.add({ targets: this.colorGrade, alpha, duration: 950, ease: 'Sine.InOut' });
    }
  }

  private onSceneTap(pointer: Phaser.Input.Pointer) {
    const ripple = this.add.circle(pointer.x, pointer.y, 7, 0xffefd0, 0).setStrokeStyle(1.5, 0xffefd0, 0.7).setDepth(9);
    this.tweens.add({ targets: ripple, radius: 25, alpha: 0, duration: 440, ease: 'Sine.Out', onComplete: () => ripple.destroy() });
  }
}
