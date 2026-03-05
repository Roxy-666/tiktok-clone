import { useState, useEffect } from 'react'
import VideoPlayer from '../components/VideoPlayer'
import './Home.css'

// 模拟视频数据
const mockVideos = [
  {
    id: 1,
    videoUrl: 'https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4',
    user: {
      username: 'coding_master',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop&crop=face'
    },
    description: '学习React Hooks的最佳实践 #编程 #React',
    likes: 1234,
    comments: 89,
    shares: 45
  },
  {
    id: 2,
    videoUrl: 'https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_2mb.mp4',
    user: {
      username: 'web_dev_pro',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face'
    },
    description: 'CSS Grid布局技巧分享 ✨ #前端开发 #CSS',
    likes: 2567,
    comments: 156,
    shares: 78
  },
  {
    id: 3,
    videoUrl: 'https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4',
    user: {
      username: 'js_ninja',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face'
    },
    description: 'JavaScript异步编程深度解析 🚀 #JavaScript #异步',
    likes: 3421,
    comments: 234,
    shares: 123
  }
]

function Home() {
  const [currentVideo, setCurrentVideo] = useState(0)
  const [videos] = useState(mockVideos)

  const handleScroll = (e) => {
    const { scrollTop, scrollHeight, clientHeight } = e.target
    const scrollPercent = scrollTop / (scrollHeight - clientHeight)
    
    // 根据滚动位置切换视频
    const videoIndex = Math.floor(scrollPercent * videos.length)
    if (videoIndex !== currentVideo && videoIndex < videos.length) {
      setCurrentVideo(videoIndex)
    }
  }

  return (
    <div className="home" onScroll={handleScroll}>
      <div className="video-container">
        {videos.map((video, index) => (
          <VideoPlayer
            key={video.id}
            video={video}
            isActive={index === currentVideo}
          />
        ))}
      </div>
    </div>
  )
}

export default Home