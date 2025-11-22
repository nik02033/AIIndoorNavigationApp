import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./components/ui/tabs";
import { ProductSearch } from "./components/ProductSearch";
import { ShoppingList } from "./components/ShoppingList";
import { SupermarketMap } from "./components/SupermarketMap";
import { NavigationPanel } from "./components/NavigationPanel";
import { LandingPage } from "./components/LandingPage";
import { Login } from "./components/Login";
import { StoreMap } from "./components/StoreMap";
import { Product } from "./lib/products";
import { optimizeRoute, generateRoutePath, generateRouteInsights } from "./lib/navigation";
import { Store, Navigation, List } from "lucide-react";
import { Button } from "./components/ui/button";
import { ArrowLeft } from "lucide-react";
import { Camera } from "lucide-react";
import { AlertCircle } from "lucide-react";

type AppScreen = "landing" | "login" | "shopping" | "storeSelection";
type UserType = "shopper" | "retailer" | "brand" | null;

function App() {
  const [currentScreen, setCurrentScreen] = useState<AppScreen>("landing");
  const [userType, setUserType] = useState<UserType>(null);
  const [shoppingList, setShoppingList] = useState<Product[]>([]);
  const [checkedProducts, setCheckedProducts] = useState<Set<string>>(new Set());
  const [isNavigating, setIsNavigating] = useState(false);
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [optimizedRoute, setOptimizedRoute] = useState<Product[]>([]);
  const [routeInsights, setRouteInsights] = useState<string[]>([]);
  const [activeTab, setActiveTab] = useState("search");

  // User's current location (starts at entrance - top right)
  const [currentLocation, setCurrentLocation] = useState({ x: 890, y: 50 });

  // Cart location
  const cartLocation = { x: 735, y: 85 };
  
  // Checkout location (center of checkout counters)
  const checkoutLocation = { x: 445, y: 80 };
  
  // Exit location (top left)
  const exitLocation = { x: 105, y: 50 };

  const handleSelectPath = (path: "shopper" | "retailer" | "brand") => {
    setUserType(path);
    if (path === "shopper") {
      // Shoppers don't need to login
      setCurrentScreen("shopping");
    } else {
      // Retailer and Brand need to login
      setCurrentScreen("login");
    }
  };

  const handleLogin = () => {
    setCurrentScreen("shopping");
  };

  const handleBackToLanding = () => {
    setCurrentScreen("landing");
    setUserType(null);
  };

  const handleChangeStore = () => {
    setCurrentScreen("storeSelection");
  };

  const handleSelectStore = (store: any) => {
    // For now, just go back to shopping - in future this would load the selected store's data
    setCurrentScreen("shopping");
  };

  const handleBackToShopping = () => {
    setCurrentScreen("shopping");
  };

  const addToShoppingList = (product: Product) => {
    if (!shoppingList.find((p) => p.id === product.id)) {
      setShoppingList([...shoppingList, product]);
    }
  };

  const removeFromShoppingList = (productId: string) => {
    setShoppingList(shoppingList.filter((p) => p.id !== productId));
    const newChecked = new Set(checkedProducts);
    newChecked.delete(productId);
    setCheckedProducts(newChecked);
  };

  const toggleProductChecked = (productId: string) => {
    const newChecked = new Set(checkedProducts);
    if (newChecked.has(productId)) {
      newChecked.delete(productId);
    } else {
      newChecked.add(productId);
    }
    setCheckedProducts(newChecked);
  };

  const startNavigation = () => {
    if (shoppingList.length === 0) return;

    // Optimize route starting from cart location
    const optimized = optimizeRoute(shoppingList, cartLocation);
    setOptimizedRoute(optimized);
    
    // Generate insights
    const insights = generateRouteInsights(optimized, cartLocation);
    setRouteInsights(insights);
    
    // Reset navigation state
    setCurrentStepIndex(0);
    setIsNavigating(true);
    setActiveTab("map");
    
    // Reset current location to entrance
    setCurrentLocation({ x: 890, y: 50 });
  };

  const handleNextStep = () => {
    if (currentStepIndex === 0) {
      // Moving from entrance to cart
      setCurrentLocation(cartLocation);
      setCurrentStepIndex(1);
    } else if (currentStepIndex === 1) {
      // Moving from cart to first product
      if (optimizedRoute.length > 0) {
        setCurrentLocation(optimizedRoute[0].position);
        setCurrentStepIndex(2);
      }
    } else if (currentStepIndex - 2 < optimizedRoute.length) {
      // Mark previous product as found
      const prevProductIndex = currentStepIndex - 2;
      if (prevProductIndex >= 0 && optimizedRoute[prevProductIndex]) {
        const newChecked = new Set(checkedProducts);
        newChecked.add(optimizedRoute[prevProductIndex].id);
        setCheckedProducts(newChecked);
      }
      
      // Move to next product or checkout
      const nextProductIndex = currentStepIndex - 1;
      if (nextProductIndex < optimizedRoute.length) {
        // Move to next product
        setCurrentLocation(optimizedRoute[nextProductIndex].position);
        setCurrentStepIndex(currentStepIndex + 1);
      } else {
        // All products collected, move to checkout
        setCurrentLocation(checkoutLocation);
        setCurrentStepIndex(currentStepIndex + 1);
      }
    } else if (currentStepIndex === optimizedRoute.length + 2) {
      // Move from checkout to exit
      setCurrentLocation(exitLocation);
      setCurrentStepIndex(currentStepIndex + 1);
    } else {
      // Navigation complete
      setIsNavigating(false);
      setCurrentStepIndex(0);
      setActiveTab("list");
    }
  };

  const handlePreviousStep = () => {
    if (currentStepIndex > 0) {
      if (currentStepIndex === 1) {
        // Go back to entrance
        setCurrentLocation({ x: 890, y: 50 });
      } else if (currentStepIndex <= optimizedRoute.length) {
        // Go back to previous product
        setCurrentLocation(optimizedRoute[currentStepIndex - 2].position);
      } else {
        // Go back from checkout to last product
        setCurrentLocation(optimizedRoute[optimizedRoute.length - 1].position);
      }
      setCurrentStepIndex(currentStepIndex - 1);
    }
  };

  const stopNavigation = () => {
    setIsNavigating(false);
    setCurrentStepIndex(0);
    setCurrentLocation({ x: 890, y: 50 });
  };

  // Generate full route path including entrance -> cart -> products -> checkout
  const fullRoutePath = isNavigating
    ? generateRoutePath(optimizedRoute, { x: 890, y: 50 }, cartLocation)
    : [];

  // Show landing page
  if (currentScreen === "landing") {
    return <LandingPage onSelectPath={handleSelectPath} />;
  }

  // Show login page
  if (currentScreen === "login" && (userType === "retailer" || userType === "brand")) {
    return <Login userType={userType} onLogin={handleLogin} onBack={handleBackToLanding} />;
  }

  // Show store selection
  if (currentScreen === "storeSelection") {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center p-0 sm:p-4">
        <div className="w-full h-screen sm:h-auto sm:max-w-md bg-black sm:rounded-3xl shadow-2xl shadow-cyan-500/20 border border-cyan-500/30 overflow-hidden">
          <div className="p-4 overflow-y-auto h-screen sm:h-auto">
            <StoreMap onSelectStore={handleSelectStore} onBack={handleBackToShopping} />
          </div>
        </div>
      </div>
    );
  }

  // Show shopping app
  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-0 sm:p-4">
      <div className="w-full h-screen sm:h-auto sm:max-w-md bg-black sm:rounded-3xl shadow-2xl shadow-cyan-500/20 border border-cyan-500/30 overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-black via-cyan-950 to-black border-b-2 border-cyan-500 text-white p-6 pb-8">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-3 flex-1">
              <Store className="h-8 w-8 text-cyan-400" />
              <div className="flex-1">
                <h1 className="text-white">MU P.O.D Market</h1>
                <p className="text-cyan-300 text-sm">1290 S Normal Ave</p>
              </div>
            </div>
            <Button
              onClick={handleBackToLanding}
              variant="ghost"
              size="sm"
              className="text-cyan-400 hover:bg-cyan-500/20 hover:text-cyan-300"
            >
              <ArrowLeft className="h-5 w-5" />
            </Button>
          </div>
          
          {/* Action Buttons */}
          <div className="flex gap-2 mt-3">
            <Button
              variant="outline"
              size="sm"
              className="bg-cyan-500/10 text-cyan-400 border-cyan-500/50 hover:bg-cyan-500/20 hover:border-cyan-400 text-xs flex-1"
              onClick={handleChangeStore}
            >
              Change Store
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="bg-cyan-500/10 text-cyan-400 border-cyan-500/50 hover:bg-cyan-500/20 hover:border-cyan-400 text-xs flex-1"
            >
              Create Account
            </Button>
          </div>
        </div>

        {/* Main Content */}
        <div className="p-4 bg-black">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-3 mb-4 bg-zinc-900 border border-cyan-500/30">
              <TabsTrigger value="search" className="text-xs data-[state=active]:bg-cyan-500 data-[state=active]:text-black">
                <Store className="h-4 w-4 mr-1" />
                Search
              </TabsTrigger>
              <TabsTrigger value="list" className="text-xs data-[state=active]:bg-cyan-500 data-[state=active]:text-black">
                <List className="h-4 w-4 mr-1" />
                List ({shoppingList.length})
              </TabsTrigger>
              <TabsTrigger value="map" className="text-xs data-[state=active]:bg-cyan-500 data-[state=active]:text-black">
                <Navigation className="h-4 w-4 mr-1" />
                Map
              </TabsTrigger>
            </TabsList>

            <TabsContent value="search" className="mt-0">
              <ProductSearch
                onAddProduct={addToShoppingList}
                selectedProducts={shoppingList}
              />
            </TabsContent>

            <TabsContent value="list" className="mt-0">
              <ShoppingList
                products={shoppingList}
                checkedProducts={checkedProducts}
                onRemoveProduct={removeFromShoppingList}
                onToggleChecked={toggleProductChecked}
                onStartNavigation={startNavigation}
                onAddProduct={addToShoppingList}
              />
            </TabsContent>

            <TabsContent value="map" className="mt-0">
              <div className="space-y-4">
                {/* Action Buttons */}
                <div className="grid grid-cols-2 gap-3">
                  <Button
                    onClick={() => {
                      // Placeholder for future camera integration
                      alert("Camera feature coming soon! This will enable AR navigation.");
                    }}
                    className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white shadow-lg shadow-purple-500/50"
                    size="lg"
                  >
                    <Camera className="h-5 w-5 mr-2" />
                    Open Camera
                  </Button>
                  
                  <Button
                    onClick={() => {
                      // Placeholder for report issues functionality
                      alert("Report an issue: This feature will let you report store problems, incorrect product locations, or navigation issues.");
                    }}
                    className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white shadow-lg shadow-orange-500/50"
                    size="lg"
                  >
                    <AlertCircle className="h-5 w-5 mr-2" />
                    Report Issue
                  </Button>
                </div>
                
                {/* Map with Legend */}
                <SupermarketMap
                  selectedProducts={isNavigating ? optimizedRoute : shoppingList}
                  currentLocation={currentLocation}
                  route={fullRoutePath}
                />

                {/* Navigation Panel */}
                {isNavigating ? (
                  <NavigationPanel
                    currentStep={currentStepIndex}
                    totalSteps={optimizedRoute.length + 3} // +3 for cart, checkout, and exit
                    currentProduct={
                      currentStepIndex === 0
                        ? null
                        : currentStepIndex === 1
                        ? null
                        : currentStepIndex <= optimizedRoute.length + 1
                        ? optimizedRoute[currentStepIndex - 2]
                        : null
                    }
                    nextProduct={
                      currentStepIndex === 0
                        ? null
                        : currentStepIndex < optimizedRoute.length + 1
                        ? optimizedRoute[currentStepIndex - 1]
                        : null
                    }
                    isAtCart={currentStepIndex === 1}
                    isAtCheckout={currentStepIndex === optimizedRoute.length + 2}
                    isAtExit={currentStepIndex === optimizedRoute.length + 3}
                    currentLocation={currentLocation}
                    nextLocation={
                      currentStepIndex === 0
                        ? cartLocation
                        : currentStepIndex === 1 && optimizedRoute.length > 0
                        ? optimizedRoute[0].position
                        : currentStepIndex < optimizedRoute.length + 1 && currentStepIndex > 1
                        ? optimizedRoute[currentStepIndex - 1].position
                        : currentStepIndex === optimizedRoute.length + 1
                        ? checkoutLocation
                        : currentStepIndex === optimizedRoute.length + 2
                        ? exitLocation
                        : null
                    }
                    routePath={fullRoutePath}
                    onNext={handleNextStep}
                    onPrevious={handlePreviousStep}
                    onStop={stopNavigation}
                    routeInsights={routeInsights}
                  />
                ) : (
                  <div className="text-center py-8 text-cyan-400/50">
                    <Navigation className="h-12 w-12 mx-auto mb-3 opacity-30" />
                    <p>Add items to your list and start navigation</p>
                  </div>
                )}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}

export default App;