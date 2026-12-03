import { useEffect, useRef, useState } from 'react';
import type { CSSProperties } from 'react';
import type { Skill } from '../database/types';

// Temps (en millisecondes) avant qu'une carte retournée revienne toute seule face visible
const RETURN_DELAY = 5000;

// Cartes de compétences : un clic (ou toucher) retourne la carte, un second clic la remet.
// Sans action, la carte se remet toute seule au bout de RETURN_DELAY.
export default function SkillCards({ skills }: { skills: Skill[] }) {
	const [flipped, setFlipped] = useState<number[]>([]);
	// un minuteur par carte retournée
	const timers = useRef(new Map<number, ReturnType<typeof setTimeout>>());

	const unflip = (i: number) => {
		clearTimeout(timers.current.get(i));
		timers.current.delete(i);
		setFlipped((f) => f.filter((x) => x !== i));
	};

	const toggle = (i: number) => {
		if (flipped.includes(i)) return unflip(i);
		setFlipped((f) => [...f, i]);
		timers.current.set(i, setTimeout(() => unflip(i), RETURN_DELAY));
	};

	// on arrête les minuteurs si le composant disparaît
	useEffect(() => () => timers.current.forEach(clearTimeout), []);

	return (
		<div className="g sk">
			{skills.map((s, i) => (
				// L'apparition (.rv) est sur un conteneur dont la classe ne change jamais :
				// sinon React effacerait la classe "in" ajoutée par le script et la carte disparaîtrait au clic.
				<div
					key={s.name}
					className="fc-wrap rv"
					data-f="z"
					style={{ '--d': `${i * 0.07}s` } as CSSProperties}
					suppressHydrationWarning
				>
					<button
						type="button"
						className={`fc ${flipped.includes(i) ? 'flip' : ''}`}
						aria-pressed={flipped.includes(i)}
						aria-label={`${s.name} : ${s.text}`}
						onClick={() => toggle(i)}
					>
						<span className="fi">
							<span className="f">
								<span className="m bang">{s.symbol}</span>
								<b>{s.name}</b>
							</span>
							<span className="b">
								{s.text}
								<small className="back-hint">Clique pour retourner</small>
							</span>
						</span>
					</button>
				</div>
			))}
		</div>
	);
}
