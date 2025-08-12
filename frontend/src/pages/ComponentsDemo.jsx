import React, { useState } from 'react';

// Import components
import Button from '../components/Button';
import Alert from '../components/Alert';
import Modal from '../components/Modal';
import Tag from '../components/Tag';
import Accordion from '../components/Accordion';
import Progress from '../components/Progress';
import Breadcrumb from '../components/Breadcrumb';
import Comment from '../components/Comment';
import Carousel from '../components/Carousel';
import FileUpload from '../components/FileUpload';
import Table from '../components/Table';
import Rating from '../components/Rating';
import Switch from '../components/Switch';
import Pagination from '../components/Pagination';
import Timeline from '../components/Timeline';
import Chip from '../components/Chip';

const ComponentsDemo = () => {
  // State for interactive components
  const [showModal, setShowModal] = useState(false);
  const [alertVisible, setAlertVisible] = useState(true);
  const [rating, setRating] = useState(3);
  const [switchOn, setSwitchOn] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedFiles, setSelectedFiles] = useState([]);
  
  // Sample data for components
  const breadcrumbItems = [
    { label: 'Home', href: '/' },
    { label: 'Components', href: '/components' },
    { label: 'Demo', href: '/components/demo', active: true }
  ];
  
  const tableColumns = [
    { key: 'name', header: 'Name' },
    { key: 'type', header: 'Type' },
    { key: 'description', header: 'Description' }
  ];
  
  const tableData = [
    { id: 1, name: 'Button', type: 'Basic', description: 'Interactive button component' },
    { id: 2, name: 'Alert', type: 'Feedback', description: 'Contextual feedback messages' },
    { id: 3, name: 'Modal', type: 'Feedback', description: 'Dialog requiring user interaction' }
  ];
  
  const timelineItems = [
    { 
      id: 1, 
      title: 'Project Started', 
      date: '2023-01-15', 
      content: 'Initial project setup and planning', 
      status: 'completed' 
    },
    { 
      id: 2, 
      title: 'UI Components', 
      date: '2023-02-10', 
      content: 'Created reusable UI component library', 
      status: 'current' 
    },
    { 
      id: 3, 
      title: 'Launch', 
      date: '2023-03-01', 
      content: 'Official product launch', 
      status: 'pending' 
    }
  ];
  
  const carouselItems = [
    { 
      id: 1, 
      image: 'https://via.placeholder.com/800x400?text=Slide+1',
      caption: 'First Slide' 
    },
    { 
      id: 2, 
      image: 'https://via.placeholder.com/800x400?text=Slide+2',
      caption: 'Second Slide' 
    },
    { 
      id: 3, 
      image: 'https://via.placeholder.com/800x400?text=Slide+3',
      caption: 'Third Slide' 
    }
  ];
  
  // File upload handlers
  const handleFilesSelected = (files) => {
    setSelectedFiles(files);
  };
  
  const handleFileRemoved = (fileToRemove) => {
    setSelectedFiles(selectedFiles.filter(file => file !== fileToRemove));
  };

  return (
    <div className="container">
      <h1>UI Components Demo</h1>
      <p className="lead">
        This page demonstrates the reusable UI components available in the Posteamelo platform.
      </p>
      
      <section className="demo-section">
        <h2>Basic Components</h2>
        
        <div className="component-demo">
          <h3>Buttons</h3>
          <div className="demo-row">
            <Button variant="primary">Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="success">Success</Button>
            <Button variant="danger">Danger</Button>
            <Button variant="outline">Outline</Button>
            <Button variant="link">Link</Button>
          </div>
        </div>
        
        <div className="component-demo">
          <h3>Tags</h3>
          <div className="demo-row">
            <Tag>Default</Tag>
            <Tag color="primary">Primary</Tag>
            <Tag color="success">Success</Tag>
            <Tag color="warning">Warning</Tag>
            <Tag color="danger">Danger</Tag>
            <Tag removable onRemove={() => alert('Tag removed')}>Removable</Tag>
            <Tag clickable onClick={() => alert('Tag clicked')}>Clickable</Tag>
          </div>
        </div>
        
        <div className="component-demo">
          <h3>Chips</h3>
          <div className="demo-row">
            <Chip label="Default" />
            <Chip label="Primary" color="primary" />
            <Chip label="Outlined" variant="outlined" />
            <Chip label="With Icon" icon="🔍" />
            <Chip 
              label="Deletable" 
              onDelete={() => alert('Chip deleted')} 
            />
            <Chip 
              label="Clickable" 
              onClick={() => alert('Chip clicked')} 
            />
          </div>
        </div>
      </section>
      
      <section className="demo-section">
        <h2>Form Components</h2>
        
        <div className="component-demo">
          <h3>Rating</h3>
          <Rating 
            value={rating} 
            onChange={setRating} 
            showValue 
          />
        </div>
        
        <div className="component-demo">
          <h3>Switch</h3>
          <Switch 
            checked={switchOn} 
            onChange={setSwitchOn} 
            label={`Switch is ${switchOn ? 'ON' : 'OFF'}`} 
          />
        </div>
        
        <div className="component-demo">
          <h3>File Upload</h3>
          <FileUpload 
            onFilesSelected={handleFilesSelected}
            onFileRemoved={handleFileRemoved}
            maxSize={5000000}
            maxFiles={3}
            acceptedTypes={['image/*', 'application/pdf']}
          />
        </div>
      </section>
      
      <section className="demo-section">
        <h2>Feedback Components</h2>
        
        <div className="component-demo">
          <h3>Alert</h3>
          {alertVisible && (
            <Alert 
              type="info" 
              dismissible 
              onDismiss={() => setAlertVisible(false)}
            >
              This is an informational alert that can be dismissed.
            </Alert>
          )}
          <Button 
            variant="outline" 
            onClick={() => setAlertVisible(true)}
            disabled={alertVisible}
          >
            Show Alert
          </Button>
        </div>
        
        <div className="component-demo">
          <h3>Modal</h3>
          <Button 
            variant="primary" 
            onClick={() => setShowModal(true)}
          >
            Open Modal
          </Button>
          
          <Modal 
            isOpen={showModal} 
            onClose={() => setShowModal(false)}
            title="Example Modal"
          >
            <p>This is an example modal dialog with custom content.</p>
            <p>Modals are useful for focused tasks that require user attention.</p>
            <div className="modal-footer">
              <Button 
                variant="secondary" 
                onClick={() => setShowModal(false)}
              >
                Close
              </Button>
              <Button 
                variant="primary" 
                onClick={() => {
                  alert('Action confirmed!');
                  setShowModal(false);
                }}
              >
                Confirm
              </Button>
            </div>
          </Modal>
        </div>
        
        <div className="component-demo">
          <h3>Progress</h3>
          <Progress.Bar value={65} showLabel />
          <br />
          <Progress.Steps 
            steps={['Cart', 'Shipping', 'Payment', 'Confirmation']} 
            currentStep={2} 
          />
        </div>
      </section>
      
      <section className="demo-section">
        <h2>Navigation Components</h2>
        
        <div className="component-demo">
          <h3>Breadcrumb</h3>
          <Breadcrumb items={breadcrumbItems} />
        </div>
        
        <div className="component-demo">
          <h3>Pagination</h3>
          <Pagination 
            currentPage={currentPage} 
            totalPages={10} 
            onPageChange={setCurrentPage} 
          />
        </div>
      </section>
      
      <section className="demo-section">
        <h2>Data Display Components</h2>
        
        <div className="component-demo">
          <h3>Accordion</h3>
          <Accordion>
            <Accordion.Item title="Section 1">
              <p>This is the content for section 1.</p>
            </Accordion.Item>
            <Accordion.Item title="Section 2">
              <p>This is the content for section 2.</p>
            </Accordion.Item>
            <Accordion.Item title="Section 3">
              <p>This is the content for section 3.</p>
            </Accordion.Item>
          </Accordion>
        </div>
        
        <div className="component-demo">
          <h3>Table</h3>
          <Table 
            columns={tableColumns} 
            data={tableData} 
            sortable 
          />
        </div>
        
        <div className="component-demo">
          <h3>Timeline</h3>
          <Timeline items={timelineItems} />
        </div>
        
        <div className="component-demo">
          <h3>Carousel</h3>
          <Carousel 
            items={carouselItems}
            autoPlay
            showIndicators
            showControls
          />
        </div>
        
        <div className="component-demo">
          <h3>Comment</h3>
          <Comment 
            author="John Doe"
            authorUrl="/users/johndoe"
            avatarUrl="https://via.placeholder.com/40"
            content="This is an example comment showing the Comment component functionality."
            date="2023-08-10T14:30:00"
            likes={5}
            onLike={() => alert('Comment liked')}
            onDelete={() => alert('Comment deleted')}
            onEdit={() => alert('Comment edit')}
          />
        </div>
      </section>
    </div>
  );
};

export default ComponentsDemo;
