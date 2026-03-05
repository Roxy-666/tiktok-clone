import { useState } from 'react'
import { Upload as UploadIcon, Camera, Music, Palette } from 'lucide-react'
import './Upload.css'

function Upload() {
  const [selectedFile, setSelectedFile] = useState(null)
  const [description, setDescription] = useState('')
  const [isUploading, setIsUploading] = useState(false)

  const handleFileSelect = (event) => {
    const file = event.target.files[0]
    if (file && file.type.startsWith('video/')) {
      setSelectedFile(file)
    }
  }

  const handleUpload = async () => {
    if (!selectedFile) return
    
    setIsUploading(true)
    
    // 模拟上传过程
    setTimeout(() => {
      setIsUploading(false)
      setSelectedFile(null)
      setDescription('')
      alert('视频上传成功！')
    }, 2000)
  }

  return (
    <div className="upload-page">
      <div className="upload-header">
        <h1>发布视频</h1>
      </div>

      <div className="upload-content">
        {!selectedFile ? (
          <div className="upload-area">
            <input
              type="file"
              accept="video/*"
              onChange={handleFileSelect}
              className="file-input"
              id="video-upload"
            />
            <label htmlFor="video-upload" className="upload-label">
              <div className="upload-icon">
                <UploadIcon size={48} />
              </div>
              <h3>选择视频上传</h3>
              <p>支持 MP4, MOV, AVI 格式</p>
              <p>建议时长 15-60 秒</p>
            </label>
          </div>
        ) : (
          <div className="video-preview">
            <video
              src={URL.createObjectURL(selectedFile)}
              controls
              className="preview-video"
            />
            <button 
              className="change-video-btn"
              onClick={() => setSelectedFile(null)}
            >
              更换视频
            </button>
          </div>
        )}

        {selectedFile && (
          <div className="video-details">
            <div className="description-section">
              <label htmlFor="description">视频描述</label>
              <textarea
                id="description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="写下你的想法..."
                maxLength={150}
                rows={4}
              />
              <div className="char-count">
                {description.length}/150
              </div>
            </div>

            <div className="editing-options">
              <h3>编辑选项</h3>
              <div className="option-buttons">
                <button className="option-btn">
                  <Music size={20} />
                  <span>添加音乐</span>
                </button>
                <button className="option-btn">
                  <Palette size={20} />
                  <span>滤镜特效</span>
                </button>
                <button className="option-btn">
                  <Camera size={20} />
                  <span>封面设置</span>
                </button>
              </div>
            </div>

            <button 
              className="publish-btn"
              onClick={handleUpload}
              disabled={isUploading}
            >
              {isUploading ? '发布中...' : '发布'}
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export default Upload