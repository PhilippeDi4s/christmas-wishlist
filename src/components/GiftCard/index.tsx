type GiftCardProps = {
  url: string;
  imgSrc: string;
  giftName: string;
};

export function GiftCard({ giftName, url, imgSrc }: GiftCardProps) {
  return (
    <div className="gift-card">
      <img
        className="gift-card-image"
        src={imgSrc}
        alt={`Imagem de ${giftName}`}
      />
      <h3 className="gift-card-title">{giftName}</h3>
      <a
        className="gift-card-button"
        href={url}
      >
        Ver item
      </a>
    </div>
  );
}
