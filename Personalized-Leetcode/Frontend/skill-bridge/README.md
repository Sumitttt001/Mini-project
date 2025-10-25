# Skill-Bridge 🌉

A personalized coding platform designed for different career tracks. Practice problems, complete assignments, and advance your tech career with role-specific learning paths.

## Features ✨

### 🎯 **Career-Focused Tracks**
- **DSA for SDE** - Master Data Structures & Algorithms for Software Development Engineer roles
- **DevOps for SRE** - Learn DevOps practices and infrastructure management for Site Reliability Engineer roles  
- **ML/DL for Data Science** - Dive into Machine Learning and Deep Learning for Data Scientist roles
- **IoT Development** - Build smart connected devices and systems
- **Full Stack Development** - Master end-to-end web application development
- **Mobile Development** - Create native and cross-platform mobile apps

### 💻 **Professional Code Editor**
- Monaco Editor integration with syntax highlighting
- Multiple language support (JavaScript, Python, Java, C++, Go, Rust, etc.)
- Real-time code execution using Judge0 API
- Customizable themes (light/dark mode)
- Font size controls and fullscreen mode
- Code download/upload functionality

### 📚 **Comprehensive Problem Management**
- Curated problems for each career track
- Difficulty levels (Easy, Medium, Hard)
- Detailed problem descriptions with examples
- Test case management
- Company tags and acceptance rates
- Progress tracking and statistics

### 📝 **Assignment System**
- Structured assignments with multiple problems
- Due date management
- Progress tracking with scores
- Attempt limits and retry functionality
- Track-specific assignments

### 🔍 **Advanced Search & Filtering**
- Search problems by title, tags, or topics
- Filter by difficulty, track, and tags
- Sort by various criteria (acceptance rate, difficulty, popularity)
- Real-time search results

### 📊 **Progress Analytics**
- Personal dashboard with solving statistics
- Streak tracking and rankings
- Completion rates per track
- Performance insights

## Tech Stack 🛠️

- **Frontend**: Next.js 15 with App Router
- **UI Components**: Custom components with Radix UI primitives
- **Styling**: Tailwind CSS with custom design system
- **Code Editor**: Monaco Editor (VS Code's editor)
- **Icons**: Lucide React
- **Code Execution**: Judge0 API integration (backend)
- **TypeScript**: Full type safety

## Getting Started 🚀

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd skill-bridge
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Project Structure 📁

```
src/
├── app/                    # Next.js App Router pages
│   ├── assignments/        # Assignments page
│   ├── problems/          # Problems listing and individual problem pages
│   ├── tracks/            # Career tracks overview
│   └── page.tsx           # Homepage
├── components/
│   ├── editor/            # Code editor components
│   ├── layout/            # Layout components (header, navigation)
│   ├── pages/             # Page-specific components
│   └── ui/                # Reusable UI components
├── lib/
│   └── utils.ts           # Utility functions and constants
└── types/
    └── index.ts           # TypeScript type definitions
```

## API Integration 🔌

The frontend is prepared for integration with Judge0 API for code execution:

### Code Execution Flow
1. User writes code in Monaco Editor
2. Code is sent to backend endpoint
3. Backend forwards to Judge0 API
4. Results are returned and displayed to user

### Required Backend Endpoints
- `POST /api/submissions` - Submit code for execution
- `GET /api/submissions/:id` - Get execution results
- `GET /api/problems` - Fetch problems list
- `GET /api/problems/:id` - Get specific problem
- `GET /api/assignments` - Fetch assignments

## Customization 🎨

### Adding New Career Tracks
1. Update `roleTrackMap` in `src/lib/utils.ts`
2. Add track-specific problems and assignments
3. Create track-specific pages if needed

### Styling
- Modify `src/app/globals.css` for global styles
- Update Tailwind configuration in `tailwind.config.js`
- Customize component styles in individual component files

## Deployment 🚀

### Vercel (Recommended)
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Other Platforms
- Build the project: `npm run build`
- Deploy the `out` folder to your hosting platform

## Environment Variables 📝

Create a `.env.local` file:

```env
# Add your environment variables here
# NEXT_PUBLIC_API_URL=your-backend-api-url
# JUDGE0_API_KEY=your-judge0-api-key
```

## Features to Implement 🚧

### Backend Integration
- [ ] Connect to Judge0 API for code execution
- [ ] User authentication and authorization
- [ ] Problem and assignment management API
- [ ] Progress tracking and analytics API

### Enhanced Features
- [ ] Discussion forums for problems
- [ ] Video tutorials and hints
- [ ] Contest and competition system
- [ ] Collaborative coding sessions
- [ ] Mobile app (React Native)

## Contributing 🤝

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Commit your changes: `git commit -m 'Add feature'`
4. Push to the branch: `git push origin feature-name`
5. Submit a pull request

## License 📄

This project is licensed under the MIT License - see the LICENSE file for details.

## Support 💬

For support, email support@skill-bridge.com or join our Discord community.

## Acknowledgments 🙏

- Monaco Editor team for the excellent code editor
- Judge0 for code execution infrastructure
- Radix UI for accessible component primitives
- Tailwind CSS for the utility-first CSS framework

---

**Built with ❤️ for the developer community**
