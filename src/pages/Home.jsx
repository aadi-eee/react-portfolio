import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import canonCamera from '../assets/canon.png';
import { contact } from '../data.js';

const taglineText = 'for my work, photos & keepsakes';
const defaultPhotos = [
  {
    src: 'https://i.pinimg.com/736x/93/0d/4d/930d4dc6d9dc632528192d0bc834f802.jpg',
    alt: 'A teddy bear with pink ears',
  },
  {
    src: 'https://i.pinimg.com/736x/a3/d2/e6/a3d2e6d96769d634e7a3a8e038fe3fe1.jpg',
    alt: 'A cute teddy bear illustration',
  },
];

export default function Home() {
  const [isIntro, setIsIntro] = useState(true);
  const [photos, setPhotos] = useState(defaultPhotos);
  const [printKey, setPrintKey] = useState(0);
  const [shutterKey, setShutterKey] = useState(0);
  const [photoError, setPhotoError] = useState('');
  const [typedTagline, setTypedTagline] = useState('');

  useEffect(() => {
    if (isIntro) return undefined;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setTypedTagline(taglineText);
      return undefined;
    }

    let typeTimer;
    const startTimer = window.setTimeout(() => {
      let characterIndex = 0;
      const typeNextCharacter = () => {
        characterIndex += 1;
        setTypedTagline(taglineText.slice(0, characterIndex));
        if (characterIndex < taglineText.length) {
          typeTimer = window.setTimeout(typeNextCharacter, 70);
        }
      };
      typeNextCharacter();
    }, 1000);

    return () => {
      window.clearTimeout(startTimer);
      window.clearTimeout(typeTimer);
    };
  }, [isIntro]);

  function printPhotos() {
    setIsIntro(false);
    setPrintKey((current) => current + 1);
    setShutterKey((current) => current + 1);
  }

  function replacePhoto(index, event) {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result !== 'string') {
        setPhotoError('That photo could not be loaded. Please try another image.');
        return;
      }
      setPhotos((current) => current.map((photo, photoIndex) =>
        photoIndex === index ? { src: reader.result, alt: `Uploaded photo ${index + 1}` } : photo
      ));
      setPhotoError('');
    };
    reader.onerror = () => setPhotoError('That photo could not be loaded. Please try another image.');
    reader.readAsDataURL(file);
    event.target.value = '';
  }

  return (
    <section className={`home-hero${isIntro ? ' intro' : ''}`}>
      <div className="home-copy">
        <span className="eyebrow">welcome, come on in</span>
        <h1 className="home-title"><span>a tiny room by</span><em>Aaditi <span className="heart" aria-hidden="true">♡</span></em></h1>
        <p className="lead" aria-label={taglineText}>
          <span aria-hidden="true">{typedTagline}</span>
          <span className={`typewriter-caret${typedTagline === taglineText ? ' done' : ''}`} aria-hidden="true" />
        </p>
        <p>
          I’m Aaditi, a second-semester Computer Science student at Gachon
          University, learning to turn ideas into friendly, interactive websites.
        </p>
        <div className="row">
          <div className="home-project-links">
            <Link className="btn" to="/projects">See my projects <span aria-hidden="true">✦</span></Link>
            <a className="btn" href={contact.github} target="_blank" rel="noreferrer">Visit my GitHub ↗</a>
          </div>
          <Link className="btn ghost" to="/about">About me</Link>
        </div>
      </div>
      <div className="home-art">
        <span className="art-star one" aria-hidden="true">✦</span>
        <span className="art-star two" aria-hidden="true">✧</span>
        <figure className="polaroid">
          <div className="polaroid-photo" aria-hidden="true">♡</div>
          <figcaption>a little keepsake</figcaption>
        </figure>
        <div className="printer" aria-label="Photo strip" aria-hidden={isIntro}>
          <div key={printKey} className={`strip${printKey ? ' print' : ''}`}>
            {photos.map((photo, index) => (
              <label className="shot" key={index}>
                <img src={photo.src} alt={photo.alt} />
                <input
                  type="file"
                  accept="image/*"
                  aria-label={`Replace photo ${index + 1}`}
                  disabled={isIntro}
                  onChange={(event) => replacePhoto(index, event)}
                />
              </label>
            ))}
            <p className="strip-caption">you're so cute</p>
          </div>
        </div>
        <button className="camera-art" type="button" onClick={printPhotos} aria-label="Take a photo and print the photo strip">
          <img src={canonCamera} alt="" />
        </button>
        <span className={`camera-hint${isIntro ? ' visible' : ''}`} aria-hidden={!isIntro}>tap the camera to see your surprise</span>
        <button className="print-again" type="button" onClick={printPhotos} aria-label="Print the photos again" aria-hidden={isIntro} tabIndex={isIntro ? -1 : 0}>↻</button>
        <span className="art-note" aria-hidden="true">made with a little love</span>
        <span className="sr-only" role="status">{photoError}</span>
      </div>
      {shutterKey > 0 && <span key={shutterKey} className="shutter" aria-hidden="true" />}
    </section>
  );
}
