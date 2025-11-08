import {
    Route,
    Navigate,
    createBrowserRouter,
    createRoutesFromElements,
} from 'react-router-dom';
import RouterApp from './RouterApp.js';
import RealEstateCompanyRepresentativeRegistration from './pages/RealEstateCompanyRepresentativeRegistration/index.tsx';
import RealEstateCompanyRepresentativeSearch from './pages/RealEstateCompanyRepresentativeSearch/index.tsx';
import RealEstateCompanyRepresentativeModification from './pages/RealEstateCompanyRepresentativeModification/index.tsx';
import RealEstateCompanyRepresentativeDeletion from './pages/RealEstateCompanyRepresentativeDeletion/index.tsx';
import RealEstateOwnerRegistration from './pages/RealEstateOwnerRegistration/index.tsx';
import RealEstateOwnerSearch from './pages/RealEstateOwnerSearch/index.tsx';
import RealEstateOwnerModification from './pages/RealEstateOwnerModification/index.tsx';
import RealEstateOwnerDeletion from './pages/RealEstateOwnerDeletion/index.tsx';
import RealEstateRegistration from './pages/RealEstateRegistration/index.tsx';
import RealEstateSearch from './pages/RealEstateSearch/index.tsx';
import RealEstateModification from './pages/RealEstateModification/index.tsx';
import RealEstateDeletion from './pages/RealEstateDeletion/index.tsx';
import RealEstateBusiness from './pages/RealEstateBusiness/index.tsx';
import MonthlyStatement from './pages/MonthlyStatement/index.tsx';
import MonthlyStatementRegistration from './pages/MonthlyStatementRegistration/index.tsx';
import MonthlyStatementModification from './pages/MonthlyStatementModification/index.tsx';
import MonthlyStatementDeletion from './pages/MonthlyStatementDeletion/index.tsx';

const routesLink = createBrowserRouter(
    createRoutesFromElements(
        <Route element={<RouterApp />}>
            <Route
                path="/realestatecompanyrepresentative/registration"
                element={<RealEstateCompanyRepresentativeRegistration />}
            />
            <Route
                path="/realestatecompanyrepresentative/search"
                element={<RealEstateCompanyRepresentativeSearch />}
            />
            <Route
                path="/realestatecompanyrepresentative/modification/:id"
                element={<RealEstateCompanyRepresentativeModification />}
            />
            <Route
                path="/realestatecompanyrepresentative/deletion/:id"
                element={<RealEstateCompanyRepresentativeDeletion />}
            />
            <Route
                path="/realestateowner/registration"
                element={<RealEstateOwnerRegistration />}
            />
            <Route
                path="/realestateowner/search"
                element={<RealEstateOwnerSearch />}
            />
            <Route
                path="/realestateowner/modification/:id"
                element={<RealEstateOwnerModification />}
            />
            <Route
                path="/realestateowner/deletion/:id"
                element={<RealEstateOwnerDeletion />}
            />
            <Route path="/realestate" element={<RealEstateRegistration />} />
            <Route path="/realestate/search" element={<RealEstateSearch />} />
            <Route
                path="/realestate/modification/:id"
                element={<RealEstateModification />}
            />
            <Route
                path="/realestate/deletion/:id"
                element={<RealEstateDeletion />}
            />
            <Route
                path="/realestatebusiness"
                element={<RealEstateBusiness />}
            />
            {/* <Route path="/realestatelist/:id" element={<RealEstateList />} /> */}
            <Route
                path="/realestatebusiness/monthlystatement"
                element={<MonthlyStatement />}
            />
            <Route
                path="/realestatebusiness/monthlystatement/registration"
                element={<MonthlyStatementRegistration />}
            />
            <Route
                path="/realestatebusiness/monthlystatement/modification/:id"
                element={<MonthlyStatementModification />}
            />
            <Route
                path="/realestatebusiness/monthlystatement/deletion/:id"
                element={<MonthlyStatementDeletion />}
            />
            <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
    )
);

export default routesLink;
