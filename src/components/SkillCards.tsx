import { useState } from 'react';
import type { CSSProperties } from 'react';
import type { Skill } from '../database/types';

// Cartes de compétences : survol (ordinateur) ou clic/toucher (mobile) pour les retourner.
export default function SkillCards({ skills }: { skills: Skill[] }) {
	const [flipped, setFlipped] = useState<number[]>([]);

	const toggle = (i: number) =>
		setFlipped((f) => (f.includes(i) ? f.filter((x) => x !== i) : [...f, i]));

	return (
		<div className="g sk">
			{skills.map((s, i) => (
				<button
					key={s.name}
					type="button"
					className={`fc rv ${flipped.includes(i) ? 'flip' : ''}`}
					data-f="z"
					style={{ '--d': `${i * 0.07}s` } as CSSProperties}
					aria-pressed={flipped.includes(i)}
					onClick={() => toggle(i)}
					suppressHydrationWarning
				>
					<span className="fi">
						<span className="f">
							<span className="m bang">{s.symbol}</span>
							<b>{s.name}</b>
						</span>
						<span className="b">{s.text}</span>
					</span>
				</button>
			))}
		</div>
	);
}
