const HeroSection = () =>
{
    return(
        <main className="hero container">
            <div className="hero-content">
                <h1>YOUR FEET DESERVES BEST</h1>
                <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Quam, expedita!</p>
                <div className="hero-btn">
                    <button>Shop now</button>
                    <button className="secondary-btn">Category</button>
                </div>

                <div className="shopping">
                    <p>also available on</p>
                </div>
                <div className="brand-icon">
                    <img src="/images/amazon.png" alt="amazon-logo" />
                    <img src="/images/flipkart.png" alt="flipkart" />
                </div>
            </div>
            <div className="hero-image">
                <img src="/images/shoe_image.png" alt="shoes" />
            </div>
        </main>
    )
};

export default HeroSection;