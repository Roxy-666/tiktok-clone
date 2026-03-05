import { useState, useRef, useEffect } from 'react'
import { Heart, MessageCircle, Share, MoreHorizontal } from 'lucide-react'
import './VideoPlayer.css'

function VideoPlayer({ video, isActive }) {
  const [isLiked, setIsLiked] = useState(false)
  const [isPlaying, setIsPlaying] = useState(false)
  const videoRef = useRef(null)

  useEffect(() => {
    if (isActive && videoRef.current) {
      videoRef.current.play()
      setIsPlaying(true)
    } else if (videoRef.current) {
      videoRef.current.pause()
      setIsPlaying(false)
    }
  }, [isActive])

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause()
      } else {
        videoRef.current.play()
      }
      setIsPlaying(!isPlaying)
    }
  }

  const toggleLike = () => {
    setIsLiked(!isLiked)
  }

  return (
    <div className="video-player">
      <video
        ref={videoRef}
        className="video"
        loop
        muted
        playsInline
        onClick={togglePlay}
        poster="https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=400&h=600&fit=crop"
      >
        <source src={video.videoUrl} type="video/mp4" />
        您的浏览器不支持视频播放
      </video>

      {/* 右侧操作栏 */}
      <div className="video-sidebar">
        <div className="user-avatar">
          <img src={video.user.avatar} alt={video.user.username} />
          <div className="follow-btn">+</div>
        </div>

        <div className="action-btn" onClick={toggleLike}>
          <Heart 
            size={32} 
            fill={isLiked ? '#ff0050' : 'transparent'}
            color={isLiked ? '#ff0050' : '#fff'}
          />
          <span>{video.likes}</span>
        </div>

        <div className="action-btn">
          <MessageCircle size={32} />
          <span>{video.comments}</span>
        </div>

        <div className="action-btn">
          <Share size={32} />
          <span>{video.shares}</span>
        </div>

        <div className="action-btn">
          <MoreHorizontal size={32} />
        </div>
      </div>

      {/* 底部信息 */}
      <div className="video-info">
        <div className="user-info">
          <span className="username">@{video.user.username}</span>
        </div>
        <div className="description">
          {video.description}
        </div>
      </div>

      {/* 播放状态指示器 */}
      {!isPlaying && (
        <div className="play-indicator">
          <div className="play-icon">▶</div>
        </div>
      )}
    </div>
  )
}

export default VideoPlayer