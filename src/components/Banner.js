import { Carousel, Container } from 'react-bootstrap';

function Banner() {
  const promotions = [
    {
      id: 1,
      title: 'Summer Collection 2026',
      description: 'Discover our latest summer fashion collection with exclusive discounts up to 50%',
      image: 'https://www.uniqlo.com/jp/ja/special-feature/lifewear-collection/common_26ss/img/men/Category-m-hero-sp.jpg',
    },
    {
      id: 2,
      title: 'Men Fashion Week',
      description: 'Explore premium men clothing with modern designs and comfortable fit',
      image: 'https://wwd.com/wp-content/uploads/2020/01/backstage-at-dior-men-fall-2020-paris-fashion-week-pfw023.jpg',
    },
    {
      id: 3,
      title: 'Women Elegant Style',
      description: 'Shop elegant women dresses, tops and accessories for every occasion',
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQxihOpmA6Gr2TNFq4M_FxtTsCs9JtiB2hFmA&s',
    },
  ];

  return (
    <Container className="mt-4 mb-5">
      <Carousel
        interval={5000}
        pause="hover"
        controls={true}
        indicators={true}
        className="rounded shadow-lg"
      >
        {promotions.map((promo) => (
          <Carousel.Item key={promo.id} style={{ minHeight: '400px' }}>
            {/* Promotional Image */}
            <img
              className="d-block w-100 rounded"
              src={promo.image}
              alt={promo.title}
              style={{ objectFit: 'cover', height: '400px' }}
            />

            {/* Overlay Content */}
            <Carousel.Caption 
              className="p-4 rounded"
              style={{ 
                background: 'rgba(0, 0, 0, 0.3)',
                bottom: '30px',
              }}
            >
              <h2 className="display-5 fw-bold text-white mb-2">{promo.title}</h2>
              <p className="lead text-white fs-5">{promo.description}</p>
            </Carousel.Caption>
          </Carousel.Item>
        ))}
      </Carousel>
    </Container>
  );
}

export default Banner;