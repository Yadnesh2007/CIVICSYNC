import React, { useState, useRef, useEffect } from 'react';
import { useIssues } from '../../context/IssueContext';
import { CATEGORIES } from '../../services/mockData';
import { autoDetectCategory } from '../../services/aiEngine';
import { Camera, Upload, MapPin, Sparkles, X, CheckCircle, AlertCircle, RefreshCw, StopCircle } from 'lucide-react';

export default function ReportWizard() {
  const { isReportWizardOpen, setIsReportWizardOpen, submitDraftReport } = useIssues();

  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [imagePreview, setImagePreview] = useState(null);
  const [location, setLocation] = useState({ lat: 18.5204, lng: 73.8567, address: "College Road, Sector 4" });
  const [isCapturingGps, setIsCapturingGps] = useState(false);
  const [isAnalyzingAi, setIsAnalyzingAi] = useState(false);

  // Camera states & refs
  const [isCameraActive, setIsCameraActive] = useState(false);
  const [cameraError, setCameraError] = useState(null);
  const videoRef = useRef(null);
  const streamRef = useRef(null);
  const nativeCameraInputRef = useRef(null);

  // Stop camera stream when wizard closes or unmounts
  useEffect(() => {
    return () => {
      stopCameraStream();
    };
  }, []);

  const stopCameraStream = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
    setIsCameraActive(false);
  };

  const handleStartCamera = async () => {
    setCameraError(null);
    try {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        throw new Error("Web Camera API is not supported on this browser.");
      }

      // Request device webcam / back camera
      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: { ideal: 'environment' },
          width: { ideal: 1280 },
          height: { ideal: 720 }
        },
        audio: false
      });

      streamRef.current = stream;
      setIsCameraActive(true);

      // Attach stream to video element
      setTimeout(() => {
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          videoRef.current.play().catch(err => console.error("Video play error:", err));
        }
      }, 100);

    } catch (err) {
      console.warn("Camera access failed or permission denied:", err);
      setCameraError(err.message || "Could not access camera. Please check camera permissions or use file upload.");
    }
  };

  const handleTakePhoto = () => {
    if (!videoRef.current) return;

    const video = videoRef.current;
    const canvas = document.createElement('canvas');
    canvas.width = video.videoWidth || 640;
    canvas.height = video.videoHeight || 480;

    const ctx = canvas.getContext('2d');
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

    const dataUrl = canvas.toDataURL('image/jpeg', 0.85);
    setImagePreview(dataUrl);
    stopCameraStream();
  };

  const handleSimulateCameraFallback = () => {
    setImagePreview("https://images.unsplash.com/photo-1515162816999-a0c47dc192f7?auto=format&fit=crop&w=800&q=80");
    setCameraError(null);
  };

  // Auto-detect category on description change
  const detected = autoDetectCategory(description, imagePreview);
  const currentCategory = category || detected.category;

  const handleCaptureGps = () => {
    setIsCapturingGps(true);
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude,
            address: `Captured GPS (${position.coords.latitude.toFixed(4)}, ${position.coords.longitude.toFixed(4)})`
          });
          setIsCapturingGps(false);
        },
        () => {
          setLocation({ lat: 18.5204, lng: 73.8567, address: "College Road, near ABC College (GPS active)" });
          setIsCapturingGps(false);
        }
      );
    } else {
      setIsCapturingGps(false);
    }
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleCloseModal = () => {
    stopCameraStream();
    setIsReportWizardOpen(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    stopCameraStream();
    setIsAnalyzingAi(true);

    setTimeout(() => {
      setIsAnalyzingAi(false);
      submitDraftReport({
        description,
        category: currentCategory,
        image: imagePreview || "https://images.unsplash.com/photo-1515162816999-a0c47dc192f7?auto=format&fit=crop&w=800&q=80",
        latitude: location.lat,
        longitude: location.lng,
        address: location.address
      });
    }, 600);
  };

  if (!isReportWizardOpen) return null;

  return (
    <div className="fixed inset-0 z-[99999] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in">
      <div className="bg-[#131B2E] border border-slate-800 rounded-3xl max-w-xl w-full p-6 sm:p-8 shadow-2xl relative overflow-hidden max-h-[90vh] overflow-y-auto">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-6">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-sky-500/20 text-sky-400 flex items-center justify-center">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white">Report a Civic Issue</h3>
              <p className="text-xs text-slate-400">AI will scan nearby active reports to prevent duplicates.</p>
            </div>
          </div>
          <button
            type="button"
            onClick={handleCloseModal}
            className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          
          {/* Media Capture / Upload Section */}
          <div className="space-y-2">
            <label className="text-xs font-semibold text-slate-300 block">
              Issue Photo / Evidence Media
            </label>

            {/* Hidden native camera capture input for mobile fallback */}
            <input
              type="file"
              accept="image/*"
              capture="environment"
              ref={nativeCameraInputRef}
              onChange={handleImageUpload}
              className="hidden"
            />

            {/* Case 1: Active Web Camera Feed */}
            {isCameraActive ? (
              <div className="relative rounded-2xl overflow-hidden border-2 border-sky-500 bg-black aspect-video flex flex-col items-center justify-center">
                <video
                  ref={videoRef}
                  autoPlay
                  playsInline
                  muted
                  className="w-full h-full object-cover"
                />
                
                {/* Camera Overlay Controls */}
                <div className="absolute bottom-3 inset-x-0 flex items-center justify-center space-x-3 px-4">
                  <button
                    type="button"
                    onClick={stopCameraStream}
                    className="px-3 py-1.5 rounded-xl bg-slate-900/80 text-slate-300 text-xs font-semibold hover:bg-slate-800 flex items-center space-x-1"
                  >
                    <X className="w-3.5 h-3.5" />
                    <span>Cancel</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleTakePhoto}
                    className="px-6 py-2.5 rounded-2xl bg-gradient-to-r from-rose-500 to-sky-500 text-white font-bold text-xs shadow-xl flex items-center space-x-2 hover:scale-105 active:scale-95 transition"
                  >
                    <Camera className="w-4 h-4" />
                    <span>Take Photo</span>
                  </button>
                </div>
              </div>
            ) : imagePreview ? (
              /* Case 2: Captured / Uploaded Image Preview */
              <div className="relative rounded-2xl overflow-hidden border border-slate-700 max-h-48 group">
                <img src={imagePreview} alt="Evidence" className="w-full h-48 object-cover" />
                <button
                  type="button"
                  onClick={() => setImagePreview(null)}
                  className="absolute top-2 right-2 p-1.5 rounded-lg bg-black/70 text-white hover:bg-rose-500 transition"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            ) : (
              /* Case 3: Initial Camera / Upload Select Options */
              <div className="space-y-2">
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={handleStartCamera}
                    className="flex flex-col items-center justify-center p-5 border-2 border-sky-500/40 hover:border-sky-400 rounded-2xl bg-sky-950/20 hover:bg-sky-950/40 transition group"
                  >
                    <div className="w-10 h-10 rounded-xl bg-sky-500/20 text-sky-400 flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
                      <Camera className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-bold text-white">Open Live Camera</span>
                    <span className="text-[10px] text-sky-300">Access Device Camera</span>
                  </button>

                  <label className="flex flex-col items-center justify-center p-5 border border-slate-700 hover:border-slate-500 rounded-2xl cursor-pointer bg-slate-900/60 hover:bg-slate-900 transition group">
                    <div className="w-10 h-10 rounded-xl bg-slate-800 text-slate-300 flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
                      <Upload className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-bold text-white">Upload File</span>
                    <span className="text-[10px] text-slate-500">JPG, PNG or Video</span>
                    <input type="file" accept="image/*,video/*" onChange={handleImageUpload} className="hidden" />
                  </label>
                </div>

                {/* Camera error / fallback prompt if permission denied or desktop without camera */}
                {cameraError && (
                  <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs flex items-center justify-between">
                    <span className="flex items-center">
                      <AlertCircle className="w-4 h-4 mr-2 text-amber-400 shrink-0" />
                      Camera unavailable or restricted.
                    </span>
                    <button
                      type="button"
                      onClick={handleSimulateCameraFallback}
                      className="px-2.5 py-1 rounded-lg bg-amber-500/20 text-amber-200 font-bold text-[11px] hover:bg-amber-500/30"
                    >
                      Use Sample Photo
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Description Input */}
          <div className="space-y-2">
            <label className="text-xs font-semibold text-slate-300 block">
              Short Description of Problem
            </label>
            <textarea
              required
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="e.g. Deep pothole right near college gate causing traffic hazard..."
              className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-sky-500 transition"
            />
          </div>

          {/* AI Category Auto-Detection & Override */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-xs font-semibold text-slate-300">Issue Category</label>
              {description.length > 3 && (
                <span className="inline-flex items-center space-x-1 text-[10px] font-bold text-sky-400 bg-sky-500/10 px-2 py-0.5 rounded-full border border-sky-500/20">
                  <Sparkles className="w-3 h-3" />
                  <span>AI Detected: {detected.category} ({detected.confidence}%)</span>
                </span>
              )}
            </div>

            <select
              value={currentCategory}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white focus:outline-none focus:border-sky-500"
            >
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          {/* GPS Geolocation Bar */}
          <div className="p-3.5 rounded-2xl bg-slate-900/80 border border-slate-800 flex items-center justify-between text-xs">
            <div className="flex items-center space-x-2 text-slate-300">
              <MapPin className="w-4 h-4 text-sky-400 shrink-0" />
              <span className="truncate max-w-[220px]">{location.address}</span>
            </div>
            <button
              type="button"
              onClick={handleCaptureGps}
              disabled={isCapturingGps}
              className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-sky-400 font-semibold text-[11px] flex items-center space-x-1 transition"
            >
              <RefreshCw className={`w-3 h-3 ${isCapturingGps ? 'animate-spin' : ''}`} />
              <span>{isCapturingGps ? 'Locating...' : 'Recalibrate GPS'}</span>
            </button>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isAnalyzingAi}
            className="w-full py-4 rounded-2xl bg-gradient-to-r from-sky-500 via-indigo-500 to-cyan-500 text-white font-bold text-sm shadow-xl shadow-sky-500/25 hover:shadow-sky-500/40 hover:scale-[1.01] active:scale-[0.99] transition flex items-center justify-center space-x-2"
          >
            {isAnalyzingAi ? (
              <>
                <RefreshCw className="w-5 h-5 animate-spin" />
                <span>Running AI Duplicate Engine...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5" />
                <span>Check for Existing Reports & Submit</span>
              </>
            )}
          </button>

        </form>

      </div>
    </div>
  );
}
