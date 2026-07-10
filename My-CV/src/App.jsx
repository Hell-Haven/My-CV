// File src/App.jsx
import Layout from './components/layout/Layout.jsx';
import CVLayout from './components/layout/CVLayout/CVLayout.jsx';
import Profile from './components/Sidebar/Profile/Profile.jsx';
import Experience from './components/MainContent/Experience.jsx';
import ContactInfo from './components/Sidebar/ContactInfo/ContactInfo.jsx';
import Education from './components/Sidebar/Education/Education.jsx';
import Skills from './components/Sidebar/Skills/Skills.jsx';



function App() {
  return (
    <Layout>
      <CVLayout 
      sidebar={
          <>
            <Profile />
            <ContactInfo />
            <Education />
            <Skills />
          </>
        }
      mainContent={<Experience />} 
    />
    </Layout>
  );
}

export default App;