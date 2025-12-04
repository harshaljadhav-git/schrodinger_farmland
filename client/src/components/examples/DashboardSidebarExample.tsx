import { Router } from "wouter";
import DashboardSidebar from "../DashboardSidebar";

export default function DashboardSidebarExample() {
  return (
    <Router>
      <div className="h-[500px]">
        <DashboardSidebar />
      </div>
    </Router>
  );
}
