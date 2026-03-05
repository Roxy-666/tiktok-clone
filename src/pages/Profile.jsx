import { useState } from 'react'
import { Settings, Grid, Heart } from 'lucide-react'
import './Profile.css'

function Profile() {
  const [activeTab, setActiveTab] = useState('videos')

  const userStats = {
    followers: '12.5K',
    following: '89',
    likes: '156.7K'
  }

  const userVideos = [
    { id: 1, thumbnail: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=200&h=300&fit=crop', views: '1.2K' },
    { id: 2, thumbnail: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=200&h=300&fit=crop', views: '856' },
    { id: 3, thumbnail: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=200&h=300&fit=crop', views: '2.1K' },
    { id: 4, thumbnail: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=200&h=300&fit=crop', views: '945' },
    { id: 5, thumbnail: 'https://images.unsplash.com/photo-1504639725590-34d0984388bd?w=200&h=300&fit=crop', views: '1.8K' },
    { id: 6, thumbnail: 'https://images.unsplash.com/photo-1517077304055-6e89abbf09b0?w=200&h=300&fit=crop', views: '672' }
  ]

  return (
    <div className="profile">
      {/* 头部 */}
      <div className="profile-header">
        <div className="header-actions">
          <Settings size={24} />
        </div>
      </div>

      {/* 用户信息 */}
      <div className="user-section">
        <div className="avatar-container">
          <img 
            src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=120&h=120&fit=crop&crop=face" 
            alt="用户头像" 
            className="user-avatar"
          />
        </div>
        
        <h2 className="username">@coding_master</h2>
        <p className="bio">全栈开发者 | React & Node.js 爱好者 🚀</p>
        
        <div className="stats">
          <div className="stat-item">
            <span className="stat-number">{userStats.following}</span>
            <span className="stat-label">关注</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">{userStats.followers}</span>
            <span className="stat-label">粉丝</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">{userStats.likes}</span>
            <span className="stat-label">获赞</span>
          </div>
        </div>

        <div className="action-buttons">
          <button className="edit-profile-btn">编辑资料</button>
          <button className="share-profile-btn">分享</button>
        </div>
      </div>

      {/* 标签页 */}
      <div className="tabs">
        <button 
          className={`tab ${activeTab === 'videos' ? 'active' : ''}`}
          onClick={() => setActiveTab('videos')}
        >
          <Grid size={20} />
        </button>
        <button 
          className={`tab ${activeTab === 'likes' ? 'active' : ''}`}
          onClick={() => setActiveTab('likes')}
        >
          <Heart size={20} />
        </button>
      </div>

      {/* 视频网格 */}
      <div className="video-grid">
        {userVideos.map(video => (
          <div key={video.id} className="video-item">
            <img src={video.thumbnail} alt="视频缩略图" />
            <div className="video-overlay">
              <span className="view-count">{video.views}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Profile