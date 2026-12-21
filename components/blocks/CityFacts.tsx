type Fact = { label: string; value: string; href?: string };

/** "FunPlay in {City}" fact list from the programmatic city data. */
export default function CityFacts({
  heading,
  facts,
}: {
  heading: string;
  facts: Fact[];
}) {
  if (!facts?.length) return null;
  return (
    <>
      <section className="fp-city-facts pt-0">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-12 col-xl-10">
              <h2 className="alt-font fw-600 text-dark-gray fs-32 mb-20px">
                {heading}
              </h2>
              <dl className="row g-0 mb-0">
                {facts.map((f, i) => (
                  <div
                    className="col-12 border-bottom border-color-extra-medium-gray pt-15px pb-15px d-sm-flex"
                    key={i}
                  >
                    <dt className="fw-600 text-dark-gray col-sm-4 pe-20px">
                      {f.label}
                    </dt>
                    <dd className="col-sm-8 mb-0">
                      {f.href ? (
                        <a href={f.href} className="text-dark-gray">
                          {f.value}
                        </a>
                      ) : (
                        f.value
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>
      <section className="fp-city-facts pt-0">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-12 col-xl-10">
              <h2 className="alt-font fw-600 text-dark-gray fs-32 mb-20px">
                Testimonials
              </h2>
              <div className="col-12 position-relative">
                <div className="row bg-white last-paragraph-no-margin">
                  <div
                    className="col-xxl-12 col-xl-12 col-lg-12 col-md-12 text-center text-lg-start"
                    style={{ height: "400px" }}
                    data-anime={
                      '{ "translateY": [0, 0], "opacity": [0,1], "duration": 1000, "delay": 0, "staggervalue": 1000, "easing": "easeOutQuad" }'
                    }
                  >
                    <div
                      className="swiper slider-one-slide md-mb-50px sm-mb-40px text-slider-style-02 our-vision-slider"
                      data-slider-options={
                        '{ "slidesPerView": 1, "loop": true, "parallax": true, "speed": 2000, "pagination": { "el": ".swiper-pagination-bullets", "clickable": true }, "navigation": { "nextEl": ".slider-one-slide-next-1", "prevEl": ".slider-one-slide-prev-1" }, "autoplay": { "delay": 5000, "disableOnInteraction": true },  "keyboard": { "enabled": true, "onlyInViewport": false }, "effect": "slide" }'
                      }
                    >
                      <div className="swiper-wrapper">
                        <div className="swiper-slide">
                          <div>
                            <iframe
                              style={{ width: "100%", height: "400px" }}
                              src="https://www.youtube.com/embed/FIT1lEjHgBQ"
                              title="YouTube video player"
                              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                              allowFullScreen
                            ></iframe>
                          </div>
                        </div>
                        <div className="swiper-slide">
                          <div>
                            <iframe
                              style={{ width: "100%", height: "400px" }}
                              src="https://www.youtube.com/embed/1fZUIN5OQ_c"
                              title="YouTube video player"
                              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                              allowFullScreen
                            ></iframe>
                          </div>
                        </div>
                        <div className="swiper-slide">
                          <div>
                            <iframe
                              style={{ width: "100%", height: "400px" }}
                              src="https://www.youtube.com/embed/_9Fq5UNubwA"
                              title="YouTube video player"
                              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                              allowFullScreen
                            ></iframe>
                          </div>
                        </div>
                        <div className="swiper-slide">
                          <div>
                            <iframe
                              style={{ width: "100%", height: "400px" }}
                              src="https://www.youtube.com/embed/Cucked5xsKI"
                              title="YouTube video player"
                              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                              allowFullScreen
                            ></iframe>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div
                  className="swiper-pagination swiper-pagination-clickable swiper-pagination-bullets"
                  style={{ bottom: "-35px" }}
                ></div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
