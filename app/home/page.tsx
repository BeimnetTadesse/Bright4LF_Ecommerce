// import React from 'react';
// import { Link } from 'react-router-dom';
// import HeroSection from "../../components/HeroSection";
// import ProductCard from '../../components/ProductCard';
// import { products } from './data/products';
// import { ArrowRight, Star } from 'lucide-react';

// const Home = () => {
//   const featuredProducts = products.filter(product => product.featured);

//   return (
//     <div className="min-h-screen">
//       {/* Hero Section */}
//       <HeroSection />

//       {/* Featured Products Section */}
//       <section className="py-16 bg-background">
//         <div className="container mx-auto px-4">
//           <div className="text-center mb-12">
//             <div className="flex items-center justify-center mb-4">
//               <Star className="w-6 h-6 text-primary mr-2" />
//               <h2 className="font-playfair font-bold text-3xl md:text-4xl text-foreground">
//                 Featured Collection
//               </h2>
//               <Star className="w-6 h-6 text-primary ml-2" />
//             </div>
//             <p className="font-inter text-lg text-muted-foreground max-w-2xl mx-auto">
//               Discover our most loved pieces, carefully selected for their exceptional beauty and craftsmanship
//             </p>
//           </div>

//           {/* Featured Products Grid */}
//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
//             {featuredProducts.map((product) => (
//               <ProductCard key={product.id} product={product} />
//             ))}
//           </div>

//           {/* View All Button */}
//           <div className="text-center">
//             <Link
//               to="/products"
//               className="inline-flex items-center justify-center font-inter font-medium px-8 py-3 border-2 border-primary text-primary rounded-lg hover:bg-primary hover:text-primary-foreground transition-all duration-300"
//             >
//               View All Products
//               <ArrowRight className="ml-2 w-5 h-5" />
//             </Link>
//           </div>
//         </div>
//       </section>

//       {/* Categories Section */}
//       <section className="py-16 bg-secondary/20">
//         <div className="container mx-auto px-4">
//           <div className="text-center mb-12">
//             <h2 className="font-playfair font-bold text-3xl md:text-4xl text-foreground mb-4">
//               Shop by Category
//             </h2>
//             <p className="font-inter text-lg text-muted-foreground max-w-2xl mx-auto">
//               Explore our diverse range of jewelry categories to find your perfect match
//             </p>
//           </div>

//           <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
//             {[
//               { name: 'Rings', emoji: '💍', href: '/products?category=rings', description: 'Engagement, wedding & statement rings' },
//               { name: 'Necklaces', emoji: '📿', href: '/products?category=necklaces', description: 'Elegant chains and pendants' },
//               { name: 'Bracelets', emoji: '✨', href: '/products?category=bracelets', description: 'Delicate and statement bracelets' },
//               { name: 'Earrings', emoji: '💫', href: '/products?category=earrings', description: 'Studs, hoops & drop earrings' }
//             ].map((category) => (
//               <Link
//                 key={category.name}
//                 to={category.href}
//                 className="group bg-card rounded-2xl p-6 text-center hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 border border-border"
//               >
//                 <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
//                   {category.emoji}
//                 </div>
//                 <h3 className="font-playfair font-semibold text-xl text-foreground mb-2">
//                   {category.name}
//                 </h3>
//                 <p className="font-inter text-sm text-muted-foreground mb-4">
//                   {category.description}
//                 </p>
//                 <div className="flex items-center justify-center text-primary group-hover:text-primary/80 transition-colors">
//                   <span className="font-inter font-medium text-sm mr-1">Shop Now</span>
//                   <ArrowRight className="w-4 h-4" />
//                 </div>
//               </Link>
//             ))}
//           </div>
//         </div>
//       </section>
//     </div>
//   );
// };

// export default Home;
