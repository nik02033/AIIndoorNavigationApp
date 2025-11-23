import { Button } from "./ui/button";
import { ArrowLeft, AlertTriangle, Package, MapPin, Droplet, Bell } from "lucide-react";
import { useState } from "react";

interface RetailerDashboardProps {
  onBack: () => void;
  storeName: string;
}

type LogView = "overview" | "lowStock" | "outOfStock" | "misplaced" | "spills";

export function RetailerDashboard({ onBack, storeName }: RetailerDashboardProps) {
  const [currentView, setCurrentView] = useState<LogView>("overview");

  // Hardcoded data
  const lowStockItems = [
    {
      id: "1",
      name: "Hot Chocolate",
      currentStock: 5,
      minStock: 15,
      location: "Aisle 3",
      category: "Beverages",
    },
  ];

  const outOfStockItems = [
    {
      id: "1",
      name: "Eggs",
      requests: 1,
      location: "Dairy Section",
      lastRequested: "2 hours ago",
    },
    {
      id: "2",
      name: "Crescent Chicken Breast",
      requests: 3,
      location: "Meat Section",
      lastRequested: "1 hour ago",
    },
  ];

  const misplacedItems = [
    {
      id: "1",
      name: "Canned Beans",
      currentLocation: "Aisle 4",
      correctLocation: "Aisle 2",
      reportedBy: "Customer",
      timeReported: "1 hour ago",
    },
  ];

  const spillsHazards = [
    {
      id: "1",
      item: "Sprite Soda Can",
      location: "Aisle 7",
      timeReported: "30 minutes ago",
      isFixed: false,
      severity: "medium" as const,
    },
  ];

  const getStockColor = (current: number, min: number) => {
    const percentage = (current / min) * 100;
    if (percentage <= 33) return "text-red-500";
    if (percentage <= 66) return "text-yellow-500";
    return "text-green-500";
  };

  const getSeverityColor = (severity: "low" | "medium" | "high") => {
    switch (severity) {
      case "low":
        return "bg-yellow-500/20 border-yellow-500/50 text-yellow-400";
      case "medium":
        return "bg-orange-500/20 border-orange-500/50 text-orange-400";
      case "high":
        return "bg-red-500/20 border-red-500/50 text-red-400";
    }
  };

  if (currentView === "lowStock") {
    return (
      <div className="space-y-4">
        {/* Header */}
        <div className="bg-gradient-to-r from-cyan-600 to-blue-600 text-white p-4 rounded-xl">
          <Button
            onClick={() => setCurrentView("overview")}
            variant="ghost"
            size="sm"
            className="text-white hover:bg-white/20 mb-2 -ml-2"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Dashboard
          </Button>
          <h2 className="text-xl">Low Stock Items</h2>
          <p className="text-cyan-100 text-sm">Items running low on inventory</p>
        </div>

        {/* Low Stock List */}
        <div className="space-y-3">
          {lowStockItems.map((item) => (
            <div
              key={item.id}
              className="bg-zinc-900 border border-cyan-500/30 rounded-xl p-4"
            >
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3 className="text-white">{item.name}</h3>
                  <p className="text-cyan-400/70 text-sm">{item.location}</p>
                </div>
                <Package className="h-5 w-5 text-yellow-500" />
              </div>

              <div className="flex items-center gap-4">
                <div>
                  <p className="text-xs text-cyan-400/70">Current Stock</p>
                  <p className={`${getStockColor(item.currentStock, item.minStock)}`}>
                    {item.currentStock} packs
                  </p>
                </div>
                <div>
                  <p className="text-xs text-cyan-400/70">Min Stock</p>
                  <p className="text-white text-sm">{item.minStock} packs</p>
                </div>
              </div>

              <div className="mt-3 bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-2 mb-3">
                <p className="text-yellow-400 text-xs">⚠️ Restock needed soon</p>
              </div>
              
              {/* Action Button */}
              <Button
                onClick={(e) => {
                  e.stopPropagation();
                  alert(`${item.name} marked as refilled!`);
                }}
                className="w-full bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white"
              >
                ✓ Refilled
              </Button>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (currentView === "outOfStock") {
    return (
      <div className="space-y-4">
        {/* Header */}
        <div className="bg-gradient-to-r from-cyan-600 to-blue-600 text-white p-4 rounded-xl">
          <Button
            onClick={() => setCurrentView("overview")}
            variant="ghost"
            size="sm"
            className="text-white hover:bg-white/20 mb-2 -ml-2"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Dashboard
          </Button>
          <h2 className="text-xl">Out of Stock Items</h2>
          <p className="text-cyan-100 text-sm">Customer requests for unavailable items</p>
        </div>

        {/* Out of Stock List */}
        <div className="space-y-3">
          {outOfStockItems.map((item) => (
            <div
              key={item.id}
              className="bg-zinc-900 border border-red-500/30 rounded-xl p-4"
            >
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3 className="text-white">{item.name}</h3>
                  <p className="text-cyan-400/70 text-sm">{item.location}</p>
                </div>
                <AlertTriangle className="h-5 w-5 text-red-500" />
              </div>

              <div className="flex items-center gap-4 mb-3">
                <div>
                  <p className="text-xs text-cyan-400/70">Customer Requests</p>
                  <p className="text-red-400 text-sm">{item.requests} request</p>
                </div>
                <div>
                  <p className="text-xs text-cyan-400/70">Last Requested</p>
                  <p className="text-white text-sm">{item.lastRequested}</p>
                </div>
              </div>

              <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-2 mb-3">
                <p className="text-red-400 text-xs">🚨 Currently out of stock</p>
              </div>
              
              {/* Action Buttons */}
              <div className="grid grid-cols-2 gap-2">
                <Button
                  onClick={(e) => {
                    e.stopPropagation();
                    alert(`Order placed for ${item.name}!`);
                  }}
                  className="bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white"
                >
                  📦 Place Order
                </Button>
                <Button
                  onClick={(e) => {
                    e.stopPropagation();
                    alert(`${item.name} marked as refilled!`);
                  }}
                  className="bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white"
                >
                  ✓ Refilled
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (currentView === "misplaced") {
    return (
      <div className="space-y-4">
        {/* Header */}
        <div className="bg-gradient-to-r from-cyan-600 to-blue-600 text-white p-4 rounded-xl">
          <Button
            onClick={() => setCurrentView("overview")}
            variant="ghost"
            size="sm"
            className="text-white hover:bg-white/20 mb-2 -ml-2"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Dashboard
          </Button>
          <h2 className="text-xl">Misplaced Items</h2>
          <p className="text-cyan-100 text-sm">Items found in incorrect locations</p>
        </div>

        {/* Misplaced Items List */}
        <div className="space-y-3">
          {misplacedItems.map((item) => (
            <div
              key={item.id}
              className="bg-zinc-900 border border-cyan-500/30 rounded-xl p-4"
            >
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3 className="text-white">{item.name}</h3>
                  <p className="text-cyan-400/70 text-sm">Reported by {item.reportedBy}</p>
                </div>
                <MapPin className="h-5 w-5 text-orange-500" />
              </div>

              <div className="space-y-2 mb-3">
                <div className="flex items-center justify-between">
                  <p className="text-xs text-cyan-400/70">Current Location</p>
                  <p className="text-red-400 text-sm">{item.currentLocation}</p>
                </div>
                <div className="flex items-center justify-between">
                  <p className="text-xs text-cyan-400/70">Correct Location</p>
                  <p className="text-green-400 text-sm">{item.correctLocation}</p>
                </div>
                <div className="flex items-center justify-between">
                  <p className="text-xs text-cyan-400/70">Time Reported</p>
                  <p className="text-white text-sm">{item.timeReported}</p>
                </div>
              </div>

              <div className="bg-orange-500/10 border border-orange-500/30 rounded-lg p-2 mb-3">
                <p className="text-orange-400 text-xs">📦 Needs relocation</p>
              </div>
              
              {/* Action Button */}
              <Button
                onClick={(e) => {
                  e.stopPropagation();
                  alert(`${item.name} marked as fixed!`);
                }}
                className="w-full bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white"
              >
                ✓ Fixed
              </Button>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (currentView === "spills") {
    return (
      <div className="space-y-4">
        {/* Header */}
        <div className="bg-gradient-to-r from-cyan-600 to-blue-600 text-white p-4 rounded-xl">
          <Button
            onClick={() => setCurrentView("overview")}
            variant="ghost"
            size="sm"
            className="text-white hover:bg-white/20 mb-2 -ml-2"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Dashboard
          </Button>
          <h2 className="text-xl">Spills & Hazards</h2>
          <p className="text-cyan-100 text-sm">Safety incidents requiring attention</p>
        </div>

        {/* Spills/Hazards List */}
        <div className="space-y-3">
          {spillsHazards.map((incident) => (
            <div
              key={incident.id}
              className="bg-zinc-900 border border-cyan-500/30 rounded-xl p-4"
            >
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3 className="text-white">Spill - {incident.item}</h3>
                  <p className="text-cyan-400/70 text-sm">{incident.location}</p>
                </div>
                <Droplet className="h-5 w-5 text-blue-500" />
              </div>

              <div className="space-y-2 mb-3">
                <div className="flex items-center justify-between">
                  <p className="text-xs text-cyan-400/70">Time Reported</p>
                  <p className="text-white text-sm">{incident.timeReported}</p>
                </div>
                <div className="flex items-center justify-between">
                  <p className="text-xs text-cyan-400/70">Status</p>
                  <p className={`text-sm ${incident.isFixed ? "text-green-400" : "text-red-400"}`}>
                    {incident.isFixed ? "✓ Fixed" : "⚠ Not Fixed"}
                  </p>
                </div>
                <div className="flex items-center justify-between">
                  <p className="text-xs text-cyan-400/70">Severity</p>
                  <span
                    className={`text-xs px-2 py-1 rounded-full border ${getSeverityColor(
                      incident.severity
                    )}`}
                  >
                    {incident.severity.charAt(0).toUpperCase() + incident.severity.slice(1)}
                  </span>
                </div>
              </div>

              {!incident.isFixed && (
                <>
                  <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-2 mb-3">
                    <p className="text-red-400 text-xs">🚨 Requires immediate attention</p>
                  </div>
                  
                  {/* Action Button */}
                  <Button
                    onClick={(e) => {
                      e.stopPropagation();
                      alert(`Spill at ${incident.location} marked as fixed!`);
                    }}
                    className="w-full bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white"
                  >
                    ✓ Fixed
                  </Button>
                </>
              )}
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Overview Dashboard
  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="bg-gradient-to-r from-cyan-600 to-blue-600 text-white p-4 rounded-xl">
        <Button
          onClick={onBack}
          variant="ghost"
          size="sm"
          className="text-white hover:bg-white/20 mb-2 -ml-2"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back
        </Button>
        <h2 className="text-xl">Retailer Dashboard</h2>
        <p className="text-cyan-100 text-sm">{storeName}</p>
      </div>

      {/* Alert Notification - Crescent Chicken Breast */}
      <div className="bg-red-500/10 border-2 border-red-500/50 rounded-xl p-4 animate-pulse">
        <div className="flex items-center gap-3">
          <Bell className="h-5 w-5 text-red-400" />
          <div className="flex-1">
            <p className="text-red-400 text-sm">
              <span className="font-semibold">Crescent Chicken Breast</span> out of stock
            </p>
            <p className="text-red-400/70 text-xs">3 customer requests</p>
          </div>
        </div>
      </div>

      {/* Dashboard Cards */}
      <div className="space-y-3">
        {/* Low Stock */}
        <div
          onClick={() => setCurrentView("lowStock")}
          className="bg-zinc-900 border border-cyan-500/30 rounded-xl p-4 cursor-pointer hover:border-cyan-400/50 transition-all"
        >
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-3">
              <div className="bg-yellow-500/20 p-2 rounded-lg">
                <Package className="h-5 w-5 text-yellow-500" />
              </div>
              <div>
                <h3 className="text-white">Low Stock</h3>
                <p className="text-cyan-400/70 text-sm">Items running low</p>
              </div>
            </div>
            <div className="bg-yellow-500/20 text-yellow-400 px-3 py-1 rounded-full text-sm">
              {lowStockItems.length}
            </div>
          </div>
        </div>

        {/* Out of Stock */}
        <div
          onClick={() => setCurrentView("outOfStock")}
          className="bg-zinc-900 border border-cyan-500/30 rounded-xl p-4 cursor-pointer hover:border-cyan-400/50 transition-all"
        >
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-3">
              <div className="bg-red-500/20 p-2 rounded-lg">
                <AlertTriangle className="h-5 w-5 text-red-500" />
              </div>
              <div>
                <h3 className="text-white">Out of Stock</h3>
                <p className="text-cyan-400/70 text-sm">Customer requests</p>
              </div>
            </div>
            <div className="bg-red-500/20 text-red-400 px-3 py-1 rounded-full text-sm">
              {outOfStockItems.length}
            </div>
          </div>
        </div>

        {/* Misplaced Items */}
        <div
          onClick={() => setCurrentView("misplaced")}
          className="bg-zinc-900 border border-cyan-500/30 rounded-xl p-4 cursor-pointer hover:border-cyan-400/50 transition-all"
        >
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-3">
              <div className="bg-orange-500/20 p-2 rounded-lg">
                <MapPin className="h-5 w-5 text-orange-500" />
              </div>
              <div>
                <h3 className="text-white">Misplaced Items</h3>
                <p className="text-cyan-400/70 text-sm">Incorrect locations</p>
              </div>
            </div>
            <div className="bg-orange-500/20 text-orange-400 px-3 py-1 rounded-full text-sm">
              {misplacedItems.length}
            </div>
          </div>
        </div>

        {/* Spills & Hazards */}
        <div
          onClick={() => setCurrentView("spills")}
          className="bg-zinc-900 border border-cyan-500/30 rounded-xl p-4 cursor-pointer hover:border-cyan-400/50 transition-all"
        >
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-3">
              <div className="bg-blue-500/20 p-2 rounded-lg">
                <Droplet className="h-5 w-5 text-blue-500" />
              </div>
              <div>
                <h3 className="text-white">Spills & Hazards</h3>
                <p className="text-cyan-400/70 text-sm">Safety incidents</p>
              </div>
            </div>
            <div className="bg-blue-500/20 text-blue-400 px-3 py-1 rounded-full text-sm">
              {spillsHazards.length}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}