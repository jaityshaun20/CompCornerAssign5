// App.jsx
import Header from "./components/Header";
import PostCard from "./components/PostCard";
import Hero from "./components/Hero";
import Footer from "./components/Footer";
function App() {
  return (
    <div className="app">
      <Header />
      <main className="main-content">
        <h2>Your Feed</h2>
        
        <Hero 
          title="Welcome to dinoTech"
          subtitle= "Future-Ready Technology Store"
          ctaText="Shop Now"
        />

        <PostCard 
          username="TechGuru42"
          avatar="https://placehold.co/40x40/FF6B6B/ffffff?text=TG42"
          content="Finally understood props in React. It's like function arguments!"
          timestamp="5 minutes ago"
          likes={5}
          comments={3}
          shares={1}
        />
        
        <PostCard 
          username="CodeNinja"
          avatar="https://placehold.co/40x40/4ECDC4/ffffff?text=CN"
          content="Building a social media clone to learn React. Best way to learn! 💪"
          timestamp="20 minutes ago"
          likes={22}
          comments={5}
          shares={2}
        />
        
        <PostCard 
          username="DevLife"
          avatar="https://placehold.co/40x40/95E77E/ffffff?text=Dev"
          content="React components + props = unlimited possibilities 🚀"
          timestamp="59 minutes ago"
          likes={51}
          comments={6}
          shares={4}
        />

        <Footer 
          storeName="DinoTech"
          description="Your trusted store for next-generation technology."
          email="support@dinotech.com"
          phone="(111) 123-4567"
          address="123 Four St, Dino City"
        />

      </main>
    </div>
  );
}

export default App;