"use client";
import { useEffect, useRef } from "react";

export default function FireworksCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    let clientWidth = window.innerWidth;
    let clientHeight = window.innerHeight;

    canvas.width = clientWidth;
    canvas.height = clientHeight;

    let fireworks = [];
    let particles = [];
    let timer = 0;

    function random(min, max) {
      return Math.random() * (max - min) + min;
    }

    // 🎆 Firework
    function Firework() {
      this.x = clientWidth / 2;
      this.y = clientHeight;
      this.tx = random(0, clientWidth);
      this.ty = random(0, clientHeight / 2);
      this.vx = (this.tx - this.x) / 100;
      this.vy = (this.ty - this.y) / 100;
      this.life = 0;

      this.update = function () {
        this.x += this.vx;
        this.y += this.vy;
        this.life++;

        if (this.life > 100) {
          // 💥 ระเบิด + สุ่มสี
          for (let i = 0; i < 80; i++) {
            particles.push(new Particle(this.x, this.y));
          }
          return true;
        }
        return false;
      };

      this.draw = function () {
        ctx.fillStyle = "white";
        ctx.fillRect(this.x, this.y, 2, 2);
      };
    }

    // 🎇 Particle
    function Particle(x, y) {
      this.x = x;
      this.y = y;
      this.vx = random(-5, 5); // กระจายแรงขึ้น
      this.vy = random(-5, 5);
      this.alpha = 1;

      // 🌈 สุ่มสี (สวย + โปร)
      this.color = `hsl(${Math.random() * 360}, 100%, 50%)`;

      this.update = function () {
        this.x += this.vx;
        this.y += this.vy;
        this.alpha -= 0.01; // อยู่ได้นานขึ้น
        return this.alpha <= 0;
      };

      this.draw = function () {
        ctx.globalAlpha = this.alpha;
        ctx.fillStyle = this.color;
        ctx.fillRect(this.x, this.y, 2, 2);
        ctx.globalAlpha = 1;
      };
    }

    function loop() {
      // fade screen
      ctx.fillStyle = "rgba(0,0,0,0.2)";
      ctx.fillRect(0, 0, clientWidth, clientHeight);

      // 🎆 ยิงพลุถี่ + หลายลูก
      if (timer % 30 === 0) {
        for (let i = 0; i < 4; i++) {
          fireworks.push(new Firework());
        }
      }

      // update fireworks
      fireworks = fireworks.filter((f) => {
        const done = f.update();
        f.draw();
        return !done;
      });

      // update particles
      particles = particles.filter((p) => {
        const done = p.update();
        p.draw();
        return !done;
      });

      timer++;
      requestAnimationFrame(loop);
    }

    loop();

    // cleanup (กัน memory leak)
    return () => {
      fireworks = [];
      particles = [];
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{ position: "fixed", top: 0, left: 0 }}
    />
  );
}