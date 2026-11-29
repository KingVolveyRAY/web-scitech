"use client";

import Image from "next/image";
import { Play, X } from "lucide-react";
import { useRef } from "react";

const videoSource = "/scitech/pengenalan.mp4";
const cover = "/scitech/expert.webp";

export function StoryVideo() {
  const dialog = useRef<HTMLDialogElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);

  function openVideo() {
    dialog.current?.showModal();
    void video.current?.play().catch(() => {});
  }

  function onClose() {
    video.current?.pause();
    trigger.current?.focus({ preventScroll: true });
  }

  return (
    <>
      <div className="story-film">
        <div className="story-film-photo">
          <Image src={cover} alt="Kegiatan praktik robotik di SciTech Academy" fill sizes="(max-width: 700px) 95vw, 65vw" preload />
        </div>
        <div className="story-film-content">
          <p className="eyebrow">Video pengenalan · 30 detik</p>
          <h2>Kenali SciTech Academy.</h2>
          <p>Ikuti perjalanan belajar dari merakit robot dan membuat game hingga bersiap untuk kompetisi.</p>
          <button ref={trigger} className="button button-light" type="button" aria-haspopup="dialog" onClick={openVideo}>
            <Play size={17} aria-hidden="true" /> Putar video
          </button>
        </div>
      </div>

      <dialog
        ref={dialog}
        className="story-dialog"
        aria-labelledby="story-dialog-title"
        onClose={onClose}
        onClick={(event) => { if (event.target === event.currentTarget) dialog.current?.close(); }}
      >
        <div className="story-dialog-content">
          <div className="story-dialog-top">
            <h3 id="story-dialog-title">Pengenalan SciTech Academy</h3>
            <button className="story-dialog-close" type="button" aria-label="Tutup video" onClick={() => dialog.current?.close()}>
              <X size={23} aria-hidden="true" />
            </button>
          </div>
          <video ref={video} aria-label="Video pengenalan SciTech Academy" controls playsInline preload="none" poster={cover}>
            <source src={videoSource} type="video/mp4" />
            <a href={videoSource}>Buka video pengenalan</a>
          </video>
        </div>
      </dialog>
    </>
  );
}
