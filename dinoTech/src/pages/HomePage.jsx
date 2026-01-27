//HomePage.jsx
import Hero from "../components/Hero"        

function HomePage(){
    return (
        <div>
            <Hero 
                title="Welcome to dinoTech"
                subtitle="Future-Ready Technology Store"
                ctaText="Shop Now"
            />

            <section className="home-intro">
                <h2>Why Shop With Us?</h2>
                <p>At Dinotech, we can bring you cutting edge technolody, afforable pricing, and a seemless shopping expiernce. From premium accessories to next-gen devices, we have it all!</p>
            </section>
        </div>
    );
}
export default HomePage;