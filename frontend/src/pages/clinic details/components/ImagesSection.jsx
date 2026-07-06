const FALLBACK =
  "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=800&q=80";

function imgUrl(filename) {
  return filename ? `http://localhost:8000/img/clinics/${filename}` : FALLBACK;
}

function ImagesSection({ clinic }) {
  const { imageCover, images = [] } = clinic || {};
  console.log(images);
  return (
    <section className="bento">
      <div className="bento-cell big">
        <img src={imgUrl(imageCover)} alt={clinic?.name || "Clinic"} />
      </div>
      <div className="bento-cell">
        <img src={imgUrl(images[0])} alt="Clinic interior" />
      </div>
      <div className="bento-cell">
        <img src={imgUrl(images[1])} alt="Clinic room" />
      </div>
      <div className="bento-cell wide">
        <img src={imgUrl(images[2])} alt="Clinic facility" />
      </div>
    </section>
  );
}

export default ImagesSection;
