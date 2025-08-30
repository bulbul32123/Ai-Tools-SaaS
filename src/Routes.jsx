import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
import NotFound from "pages/NotFound";
import PDFManagementHub from './pages/pdf-management-hub';
import FileConverter from './pages/file-converter';
import DashboardOverview from './pages/dashboard-overview';
import ImageProcessingTools from './pages/image-processing-tools';
import UserProfileManagement from './pages/user-profile-management';
import UserRegistration from './pages/user-registration';

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
      <ScrollToTop />
      <RouterRoutes>
        {/* Define your route here */}
        <Route path="/" element={<DashboardOverview />} />
        <Route path="/pdf-management-hub" element={<PDFManagementHub />} />
        <Route path="/file-converter" element={<FileConverter />} />
        <Route path="/dashboard-overview" element={<DashboardOverview />} />
        <Route path="/image-processing-tools" element={<ImageProcessingTools />} />
        <Route path="/user-profile-management" element={<UserProfileManagement />} />
        <Route path="/user-registration" element={<UserRegistration />} />
        <Route path="*" element={<NotFound />} />
      </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;
