// The button at the top right of every screen. Siri's Layout shows it.
import { Volume2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "../language.jsx";
import lines from "../voice-lines.json";

function speakWithPhone(text, lang) {
  const voice = speechSynthesis.getVoices().find((v) => v.lang.startsWith(lang));
  if (!voice) return false;
  const speech = new SpeechSynthesisUtterance(text);
  speech.voice = voice;
  speech.lang = voice.lang;
  speech.rate = 0.9;
  speechSynthesis.speak(speech);
  return true;
}

export default function ReadAloud({ voice, text }) {
  const { t, lang } = useLanguage();
  const player = useRef(null);
  const [missing, setMissing] = useState(false);

  function stop() {
    player.current?.pause();
    window.speechSynthesis?.cancel();
  }
  // Stop talking when the person changes the language or leaves the page.
  // Layout gives this a new key each time, so it also starts fresh.
  useEffect(() => stop, []);

  async function play() {
    stop();
    setMissing(false);
    // A chatbot reply has no saved file, so the phone's own voice reads it.
    if (text) return setMissing(!speakWithPhone(text, lang));
    player.current = new Audio(`/voice/${lang}/${voice}.mp3`);
    try {
      await player.current.play();
    } catch (error) {
      if (error.name === "AbortError") return; // stopped on purpose
      // The needle prick page must use a real person's voice, or stay silent.
      setMissing(lines[voice].human || !speakWithPhone(lines[voice][lang], lang));
    }
  }

  return (
    <div className="ml-auto max-w-full">
      <Button size="small" className="ml-auto" onClick={play}><Volume2 aria-hidden="true" />{t("readAloud")}</Button>
      {missing && <p role="alert" className="mt-2">{t("noVoice")}</p>}
    </div>
  );
}
