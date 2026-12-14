import Reveal from './Reveal.jsx';
import Ornament from './Ornament.jsx';

export default function Verse() {
  return (
    <section className="section" id="verse">
      <Reveal className="verse-card">
        <p className="verse-ar" lang="ar" dir="rtl">
          وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً
        </p>
        <Ornament />
        <p className="verse-en">
          “And among His signs is that He created for you spouses from among yourselves, that you may find tranquillity in
          them; and He placed between you affection and mercy.”
        </p>
        <p className="verse-ref">Surah Ar-Rum · 30:21</p>
      </Reveal>
    </section>
  );
}
