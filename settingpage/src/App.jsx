import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import SettingsPage from "./components/Setting_components";
import Profile from "./components/Profile_components";
import Address from "./components/Address_components";
import user from "../../data.json";

import {
  Handbag,
  Heart,
  Gift,
  MapPin,
  CircleUser,
  UserStar,
  BadgeInfo,
  BadgeIndianRupee,
} from "lucide-react";

const currentuser =  user[0] ;

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route
          path="/"
          element={
            <SettingsPage
              user={{
                name: currentuser.name,
                phone: currentuser.mobile,
                avatar: "👤",
              }}
              quickActions={[
                { title: "Your Orders", icon: Handbag },
                { title: "Your Wishlist", icon: Heart },
              ]}
              sections={[
                {
                  title: "Your Information",
                  items: [
                    { title: "Your Refunds", icon: BadgeIndianRupee },
                    { title: "Your Wishlist", icon: Heart },
                    { title: "E-Gift Cards", icon: Gift },
                    { title: "Saved Addresses", icon: MapPin, path: "/addresses" },
                    { title: "Profile", icon: CircleUser, path: "/profile" },
                  ],
                },
                {
                  title: "Other Information",
                  items: [
                    { title: "Suggest Products", icon: UserStar },
                    { title: "General Info", icon: BadgeInfo },
                  ],
                },
              ]}
              onLogout={() => alert("Logged out")}
            />
          }
        />

        <Route path="/profile" element={<Profile />} />
    
       <Route path="/addresses" element={<Address />} />


      </Routes>
    </BrowserRouter>
  );
}

export default App;
