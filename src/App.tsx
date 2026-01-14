import './App.css';
import TextInput from './TextInput/TextInput';
import Button from './components/Button';
import Stack from './components/Stack';
import Footer from './components/Footer';

function App() {
  return (
    <div className="app" style={{ padding: '2rem', maxWidth: '1200px', margin: '0 auto' }}>
      {/* TextInput Section */}
      <section style={{ marginBottom: '3rem' }}>
        <h2>Contact Form</h2>
        <Stack direction="column" spacing={2} style={{ maxWidth: '400px' }}>
          <TextInput 
            label="Name" 
            placeholder="Enter your name" 
            backgroundColor="#f0f0f0"
          />
          <TextInput 
            label="Email" 
            type="email" 
            placeholder="Enter your email" 
            backgroundColor="#f0f0f0"
          />
          <TextInput 
            label="Message" 
            placeholder="Type your message here..." 
            multiline 
            rows={4}
            backgroundColor="#f0f0f0"
          />
        </Stack>
      </section>

      {/* Buttons Section */}
      <section style={{ marginBottom: '3rem' }}>
        <h2  className='pb-3'>Action Buttons</h2>
        <Stack direction="row" spacing={2} wrap>
          <Button label="Primary Action" backgroundColor="#4CAF50" />
          <Button label="Secondary Action" backgroundColor="#2196F3" />
          <Button label="Warning" backgroundColor="#FF9800" />
        </Stack>
      </section>

      {/* Footer */}
      <Footer 
        brand="My Awesome App"
        links={[
          { label: 'Home', href: '#' },
          { label: 'About', href: '#' },
          { label: 'Services', href: '#' },
          { label: 'Contact', href: '#' },
        ]}
        socialLinks={[
          { label: 'Twitter', href: '#' },
          { label: 'GitHub', href: '#' },
          { label: 'LinkedIn', href: '#' },
        ]}
      />
    </div>
  );
}

export default App;