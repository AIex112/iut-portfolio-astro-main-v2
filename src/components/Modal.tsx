import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';

interface Props {
	src: string;
	alt: string;
}

// Modale React : l'image s'agrandit au clic (Échap ou clic dehors pour fermer).
// createPortal place la modale directement dans <body> pour qu'elle recouvre toute la page.
export default function Modal({ src, alt }: Props) {
	const [isOpen, setIsOpen] = useState(false);

	useEffect(() => {
		if (!isOpen) return;
		const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setIsOpen(false);
		window.addEventListener('keydown', onKey);
		return () => window.removeEventListener('keydown', onKey);
	}, [isOpen]);

	return (
		<>
			<button type="button" className="shot-btn" onClick={() => setIsOpen(true)} aria-label={`Agrandir : ${alt}`}>
				<img src={src} alt={alt} loading="lazy" />
				<span className="zoom bang">＋ AGRANDIR</span>
			</button>

			{isOpen &&
				createPortal(
					<div className="lightbox" role="dialog" aria-modal="true" onClick={() => setIsOpen(false)}>
						<div className="lb-in" onClick={(e) => e.stopPropagation()}>
							<button type="button" className="lb-x bang" onClick={() => setIsOpen(false)}>✕ FERMER</button>
							<img src={src} alt={alt} />
						</div>
					</div>,
					document.body,
				)}
		</>
	);
}
