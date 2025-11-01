'use client'

import { useState, useEffect } from 'react'

interface PromptOptions {
  subject: string
  action: string
  cameraMovement: string
  shotType: string
  lighting: string
  atmosphere: string
  environment: string
  timeOfDay: string
  weatherCondition: string
  colorPalette: string
  visualStyle: string
  genre: string
  pacing: string
  emotionalTone: string
  characterDetails: string
  clothingStyle: string
  dialogue: string
}

export default function Home() {
  const [options, setOptions] = useState<PromptOptions>({
    subject: '',
    action: '',
    cameraMovement: '',
    shotType: '',
    lighting: '',
    atmosphere: '',
    environment: '',
    timeOfDay: '',
    weatherCondition: '',
    colorPalette: '',
    visualStyle: '',
    genre: '',
    pacing: '',
    emotionalTone: '',
    characterDetails: '',
    clothingStyle: '',
    dialogue: ''
  })

  const [generatedPrompt, setGeneratedPrompt] = useState('')
  const [negativePrompt, setNegativePrompt] = useState('worst quality, inconsistent motion, blurry, jittery, distorted, watermarks')
  const [customAdditions, setCustomAdditions] = useState('')
  const [enhancePrompt, setEnhancePrompt] = useState(true)
  const [mode, setMode] = useState<'pro' | 'fast'>('pro')

  const cameraMovements = [
    'static shot', 'slow push in', 'slow pull back', 'smooth dolly forward', 'smooth dolly backward',
    'gentle pan left', 'gentle pan right', 'smooth tilt up', 'smooth tilt down',
    'tracking shot following subject', 'circular orbit around subject', 'crane shot ascending',
    'crane shot descending', 'handheld camera movement', 'steadicam follow',
    'Dutch angle (tilted)', 'zoom in', 'zoom out', 'whip pan', 'rack focus shift'
  ]

  const shotTypes = [
    'extreme close-up', 'close-up', 'medium close-up', 'medium shot', 'medium long shot',
    'long shot', 'extreme long shot', 'full body shot', 'over-the-shoulder shot',
    'point of view (POV) shot', 'bird\'s eye view', 'low angle shot', 'high angle shot',
    'eye-level shot', 'two-shot', 'cowboy shot', 'establishing shot', 'insert shot',
    'cutaway shot', 'aerial shot'
  ]

  const lightingStyles = [
    'natural daylight', 'golden hour', 'blue hour', 'harsh midday sun', 'soft diffused light',
    'dramatic side lighting', 'Rembrandt lighting', 'backlighting with rim light',
    'silhouette lighting', 'neon lighting', 'warm tungsten interior lighting',
    'cool fluorescent lighting', 'candlelight', 'firelight', 'moonlight',
    'studio three-point lighting', 'high-key lighting', 'low-key lighting',
    'chiaroscuro dramatic shadows', 'volumetric light beams', 'practical lights visible',
    'colored gel lighting', 'motivated lighting from window', 'dappled light through trees'
  ]

  const atmospheres = [
    'clear and crisp', 'foggy and mysterious', 'hazy with dust particles', 'misty',
    'smoky atmosphere', 'rainy with visible droplets', 'humid and heavy',
    'cold breath visible in air', 'ethereal and dreamlike', 'gritty and textured',
    'pristine and clean', 'industrial with steam', 'underwater light diffusion',
    'dense forest atmosphere', 'desert heat shimmer', 'urban pollution haze'
  ]

  const environments = [
    'modern urban city street', 'abandoned warehouse interior', 'lush forest clearing',
    'pristine beach coastline', 'mountain peak landscape', 'desert expanse',
    'futuristic sci-fi corridor', 'cozy living room interior', 'dimly lit bar or club',
    'corporate office space', 'industrial factory floor', 'art gallery or museum',
    'bustling marketplace', 'quiet library interior', 'rooftop overlooking city',
    'underground subway station', 'rural farmland', 'space station interior',
    'medieval castle courtyard', 'cyberpunk alleyway', 'tropical rainforest',
    'arctic tundra landscape', 'underwater coral reef', 'parking garage'
  ]

  const timesOfDay = [
    'dawn', 'early morning', 'mid-morning', 'noon', 'afternoon',
    'late afternoon', 'dusk', 'twilight', 'evening', 'night',
    'midnight', 'pre-dawn', 'golden hour morning', 'golden hour evening'
  ]

  const weatherConditions = [
    'clear sky', 'partly cloudy', 'overcast', 'light rain', 'heavy rain',
    'drizzle', 'thunderstorm', 'light snow', 'heavy snow', 'blizzard',
    'fog', 'mist', 'wind', 'calm', 'heat waves visible', 'storm approaching'
  ]

  const colorPalettes = [
    'warm tones (oranges, reds, yellows)', 'cool tones (blues, greens, purples)',
    'desaturated muted colors', 'highly saturated vibrant colors',
    'monochromatic color scheme', 'complementary color contrast',
    'earth tones (browns, greens)', 'pastel soft colors', 'neon bright colors',
    'noir black and white high contrast', 'sepia vintage tones',
    'cyan and orange blockbuster look', 'teal and magenta aesthetic',
    'golden vintage film look', 'silver cool metallic tones'
  ]

  const visualStyles = [
    'photorealistic', 'cinematic film look', 'documentary style', 'music video aesthetic',
    'noir high contrast', 'vintage film grain', 'modern digital clean',
    'anamorphic lens flares', 'bokeh depth of field', 'tilt-shift miniature effect',
    'long exposure motion blur', 'high frame rate crisp', 'slow motion',
    'time-lapse style', 'handheld raw footage', 'stabilized professional',
    '35mm film texture', '16mm film grain', 'IMAX large format',
    'surveillance camera aesthetic', 'drone footage style'
  ]

  const genres = [
    'action thriller', 'horror suspense', 'romantic drama', 'science fiction',
    'fantasy adventure', 'psychological thriller', 'crime noir', 'comedy',
    'documentary', 'western', 'period drama', 'cyberpunk', 'post-apocalyptic',
    'mystery detective', 'war epic', 'sports drama', 'coming-of-age',
    'superhero', 'disaster film', 'biographical'
  ]

  const pacingOptions = [
    'slow deliberate pacing', 'moderate steady pacing', 'fast energetic pacing',
    'frenetic rapid pacing', 'contemplative stillness', 'rhythmic measured beats',
    'building tension gradually', 'explosive sudden action'
  ]

  const emotionalTones = [
    'tense and suspenseful', 'calm and peaceful', 'melancholic and sad',
    'joyful and uplifting', 'mysterious and enigmatic', 'romantic and intimate',
    'aggressive and intense', 'reflective and contemplative', 'anxious and uneasy',
    'triumphant and victorious', 'desperate and urgent', 'whimsical and playful',
    'somber and serious', 'nostalgic and wistful', 'ominous and foreboding'
  ]

  const characterDetailOptions = [
    'young adult in early 20s', 'middle-aged person in 40s', 'elderly person in 70s',
    'athletic build muscular', 'slender build lean', 'average build normal',
    'tall height imposing', 'medium height average', 'short height compact',
    'long flowing hair', 'short cropped hair', 'bald or shaved head',
    'dark hair color', 'light blonde hair', 'red hair color', 'grey or white hair',
    'pale skin tone', 'medium skin tone', 'dark skin tone', 'olive skin tone',
    'clean-shaven face', 'full beard', 'stubble facial hair', 'moustache',
    'glasses worn', 'distinctive facial feature', 'tattoos visible', 'scars visible'
  ]

  const clothingStyles = [
    'casual modern streetwear', 'business professional suit', 'formal evening wear',
    'athletic sportswear', 'vintage retro fashion', 'futuristic sci-fi outfit',
    'traditional cultural attire', 'military or tactical gear', 'bohemian flowing clothes',
    'punk alternative style', 'elegant designer fashion', 'rugged outdoor wear',
    'medical scrubs or lab coat', 'worker uniform or coveralls', 'leather jacket and jeans',
    'hoodie and sneakers', 'trench coat', 'period costume historical'
  ]

  const dialogueExamples = [
    'character speaks passionately with hand gestures',
    'character whispers quietly and intimately',
    'character shouts angrily with intense expression',
    'character laughs genuinely with joy',
    'character talks on phone holding device to ear',
    'two characters engaged in heated argument',
    'character delivers monologue to camera',
    'character speaks nervously with stammering',
    'character gives commanding speech with authority',
    'silent character conveys emotion through expression'
  ]

  const generatePrompt = () => {
    let prompt = ''

    // Subject and action (core of the prompt)
    if (options.subject) {
      prompt += options.subject
      if (options.characterDetails) {
        prompt += `, ${options.characterDetails}`
      }
      if (options.clothingStyle) {
        prompt += `, wearing ${options.clothingStyle}`
      }
      prompt += ', '
    }

    if (options.action) {
      prompt += `${options.action} `
    }

    // Dialogue integration
    if (options.dialogue) {
      prompt += `as ${options.dialogue}, `
    }

    // Camera and shot
    const cameraShot = []
    if (options.cameraMovement) {
      cameraShot.push(options.cameraMovement)
    }
    if (options.shotType) {
      cameraShot.push(options.shotType)
    }
    if (cameraShot.length > 0) {
      prompt += `captured in ${cameraShot.join(', ')}, `
    }

    // Environment and setting
    if (options.environment) {
      prompt += `in ${options.environment} `
    }

    // Time and weather
    const conditions = []
    if (options.timeOfDay) {
      conditions.push(`during ${options.timeOfDay}`)
    }
    if (options.weatherCondition) {
      conditions.push(`with ${options.weatherCondition}`)
    }
    if (conditions.length > 0) {
      prompt += `${conditions.join(' ')}, `
    }

    // Lighting
    if (options.lighting) {
      prompt += `illuminated by ${options.lighting}, `
    }

    // Atmosphere
    if (options.atmosphere) {
      prompt += `${options.atmosphere} atmosphere, `
    }

    // Visual characteristics
    const visualElements = []
    if (options.colorPalette) {
      visualElements.push(options.colorPalette)
    }
    if (options.visualStyle) {
      visualElements.push(options.visualStyle)
    }
    if (visualElements.length > 0) {
      prompt += `${visualElements.join(', ')}, `
    }

    // Pacing and emotional tone
    if (options.pacing) {
      prompt += `${options.pacing}, `
    }
    if (options.emotionalTone) {
      prompt += `${options.emotionalTone} mood, `
    }

    // Genre
    if (options.genre) {
      prompt += `${options.genre} genre`
    }

    // Custom additions
    if (customAdditions.trim()) {
      prompt += `. ${customAdditions}`
    }

    // Clean up formatting
    prompt = prompt.replace(/,\s*$/, '').replace(/\s+/g, ' ').trim()

    setGeneratedPrompt(prompt)
  }

  useEffect(() => {
    generatePrompt()
  }, [options, customAdditions])

  const handleOptionChange = (key: keyof PromptOptions, value: string) => {
    setOptions(prev => ({ ...prev, [key]: value }))
  }

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generatedPrompt)
  }

  const copyNegativePrompt = () => {
    navigator.clipboard.writeText(negativePrompt)
  }

  const resetAll = () => {
    setOptions({
      subject: '',
      action: '',
      cameraMovement: '',
      shotType: '',
      lighting: '',
      atmosphere: '',
      environment: '',
      timeOfDay: '',
      weatherCondition: '',
      colorPalette: '',
      visualStyle: '',
      genre: '',
      pacing: '',
      emotionalTone: '',
      characterDetails: '',
      clothingStyle: '',
      dialogue: ''
    })
    setCustomAdditions('')
  }

  const loadRandomExample = () => {
    const random = <T,>(arr: T[]) => arr[Math.floor(Math.random() * arr.length)]

    setOptions({
      subject: 'A person',
      action: 'walks slowly through the space while looking around thoughtfully',
      cameraMovement: random(cameraMovements),
      shotType: random(shotTypes),
      lighting: random(lightingStyles),
      atmosphere: random(atmospheres),
      environment: random(environments),
      timeOfDay: random(timesOfDay),
      weatherCondition: random(weatherConditions),
      colorPalette: random(colorPalettes),
      visualStyle: random(visualStyles),
      genre: random(genres),
      pacing: random(pacingOptions),
      emotionalTone: random(emotionalTones),
      characterDetails: random(characterDetailOptions),
      clothingStyle: random(clothingStyles),
      dialogue: random(dialogueExamples)
    })
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-5xl font-bold text-white mb-3 bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-400">
            LTX-2 AI Video Prompt Generator
          </h1>
          <p className="text-gray-300 text-lg">Professional cinematic prompt builder for LTX-2 video generation</p>
          <div className="mt-4 flex justify-center gap-4 items-center">
            <div className="flex items-center gap-2">
              <label className="text-sm text-gray-300">Mode:</label>
              <button
                onClick={() => setMode('pro')}
                className={`px-4 py-2 rounded-lg font-medium transition-all ${
                  mode === 'pro'
                    ? 'bg-purple-600 text-white shadow-lg'
                    : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                }`}
              >
                Pro (Balanced)
              </button>
              <button
                onClick={() => setMode('fast')}
                className={`px-4 py-2 rounded-lg font-medium transition-all ${
                  mode === 'fast'
                    ? 'bg-pink-600 text-white shadow-lg'
                    : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                }`}
              >
                Fast (Speed)
              </button>
            </div>
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="enhance"
                checked={enhancePrompt}
                onChange={(e) => setEnhancePrompt(e.target.checked)}
                className="w-4 h-4"
              />
              <label htmlFor="enhance" className="text-sm text-gray-300">
                Enhance Prompt (LLM Auto-Enhancement)
              </label>
            </div>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          <div className="lg:col-span-2 space-y-4">
            {/* Subject & Character */}
            <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 shadow-xl">
              <h2 className="text-2xl font-bold text-white mb-4">Subject & Character</h2>

              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-300 mb-2">Subject/Character Description</label>
                <input
                  type="text"
                  value={options.subject}
                  onChange={(e) => handleOptionChange('subject', e.target.value)}
                  placeholder="e.g., A young woman, An elderly man, A robot"
                  className="w-full px-4 py-2 bg-white/20 border border-white/30 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>

              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-300 mb-2">Character Physical Details</label>
                <select
                  value={options.characterDetails}
                  onChange={(e) => handleOptionChange('characterDetails', e.target.value)}
                  className="w-full px-4 py-2 bg-white/20 border border-white/30 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                >
                  <option value="">Select character details...</option>
                  {characterDetailOptions.map(detail => (
                    <option key={detail} value={detail} className="bg-slate-800">{detail}</option>
                  ))}
                </select>
              </div>

              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-300 mb-2">Clothing Style</label>
                <select
                  value={options.clothingStyle}
                  onChange={(e) => handleOptionChange('clothingStyle', e.target.value)}
                  className="w-full px-4 py-2 bg-white/20 border border-white/30 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                >
                  <option value="">Select clothing style...</option>
                  {clothingStyles.map(style => (
                    <option key={style} value={style} className="bg-slate-800">{style}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Action/Movement</label>
                <input
                  type="text"
                  value={options.action}
                  onChange={(e) => handleOptionChange('action', e.target.value)}
                  placeholder="e.g., walks slowly forward, turns to face camera, gestures expressively"
                  className="w-full px-4 py-2 bg-white/20 border border-white/30 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>
            </div>

            {/* Dialogue & Emotion */}
            <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 shadow-xl">
              <h2 className="text-2xl font-bold text-white mb-4">Dialogue & Emotion</h2>

              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-300 mb-2">Dialogue/Speech Action</label>
                <select
                  value={options.dialogue}
                  onChange={(e) => handleOptionChange('dialogue', e.target.value)}
                  className="w-full px-4 py-2 bg-white/20 border border-white/30 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                >
                  <option value="">Select dialogue action...</option>
                  {dialogueExamples.map(dialogue => (
                    <option key={dialogue} value={dialogue} className="bg-slate-800">{dialogue}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Emotional Tone</label>
                <select
                  value={options.emotionalTone}
                  onChange={(e) => handleOptionChange('emotionalTone', e.target.value)}
                  className="w-full px-4 py-2 bg-white/20 border border-white/30 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                >
                  <option value="">Select emotional tone...</option>
                  {emotionalTones.map(tone => (
                    <option key={tone} value={tone} className="bg-slate-800">{tone}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Camera & Shot */}
            <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 shadow-xl">
              <h2 className="text-2xl font-bold text-white mb-4">Camera & Cinematography</h2>

              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-300 mb-2">Camera Movement</label>
                <select
                  value={options.cameraMovement}
                  onChange={(e) => handleOptionChange('cameraMovement', e.target.value)}
                  className="w-full px-4 py-2 bg-white/20 border border-white/30 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                >
                  <option value="">Select camera movement...</option>
                  {cameraMovements.map(movement => (
                    <option key={movement} value={movement} className="bg-slate-800">{movement}</option>
                  ))}
                </select>
              </div>

              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-300 mb-2">Shot Type</label>
                <select
                  value={options.shotType}
                  onChange={(e) => handleOptionChange('shotType', e.target.value)}
                  className="w-full px-4 py-2 bg-white/20 border border-white/30 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                >
                  <option value="">Select shot type...</option>
                  {shotTypes.map(shot => (
                    <option key={shot} value={shot} className="bg-slate-800">{shot}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Pacing</label>
                <select
                  value={options.pacing}
                  onChange={(e) => handleOptionChange('pacing', e.target.value)}
                  className="w-full px-4 py-2 bg-white/20 border border-white/30 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                >
                  <option value="">Select pacing...</option>
                  {pacingOptions.map(pace => (
                    <option key={pace} value={pace} className="bg-slate-800">{pace}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Lighting & Atmosphere */}
            <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 shadow-xl">
              <h2 className="text-2xl font-bold text-white mb-4">Lighting & Atmosphere</h2>

              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-300 mb-2">Lighting Style</label>
                <select
                  value={options.lighting}
                  onChange={(e) => handleOptionChange('lighting', e.target.value)}
                  className="w-full px-4 py-2 bg-white/20 border border-white/30 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                >
                  <option value="">Select lighting...</option>
                  {lightingStyles.map(light => (
                    <option key={light} value={light} className="bg-slate-800">{light}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Atmosphere</label>
                <select
                  value={options.atmosphere}
                  onChange={(e) => handleOptionChange('atmosphere', e.target.value)}
                  className="w-full px-4 py-2 bg-white/20 border border-white/30 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                >
                  <option value="">Select atmosphere...</option>
                  {atmospheres.map(atm => (
                    <option key={atm} value={atm} className="bg-slate-800">{atm}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Environment & Setting */}
            <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 shadow-xl">
              <h2 className="text-2xl font-bold text-white mb-4">Environment & Setting</h2>

              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-300 mb-2">Environment/Location</label>
                <select
                  value={options.environment}
                  onChange={(e) => handleOptionChange('environment', e.target.value)}
                  className="w-full px-4 py-2 bg-white/20 border border-white/30 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                >
                  <option value="">Select environment...</option>
                  {environments.map(env => (
                    <option key={env} value={env} className="bg-slate-800">{env}</option>
                  ))}
                </select>
              </div>

              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-300 mb-2">Time of Day</label>
                <select
                  value={options.timeOfDay}
                  onChange={(e) => handleOptionChange('timeOfDay', e.target.value)}
                  className="w-full px-4 py-2 bg-white/20 border border-white/30 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                >
                  <option value="">Select time of day...</option>
                  {timesOfDay.map(time => (
                    <option key={time} value={time} className="bg-slate-800">{time}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Weather Condition</label>
                <select
                  value={options.weatherCondition}
                  onChange={(e) => handleOptionChange('weatherCondition', e.target.value)}
                  className="w-full px-4 py-2 bg-white/20 border border-white/30 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                >
                  <option value="">Select weather...</option>
                  {weatherConditions.map(weather => (
                    <option key={weather} value={weather} className="bg-slate-800">{weather}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Visual Style */}
            <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 shadow-xl">
              <h2 className="text-2xl font-bold text-white mb-4">Visual Style & Aesthetics</h2>

              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-300 mb-2">Color Palette</label>
                <select
                  value={options.colorPalette}
                  onChange={(e) => handleOptionChange('colorPalette', e.target.value)}
                  className="w-full px-4 py-2 bg-white/20 border border-white/30 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                >
                  <option value="">Select color palette...</option>
                  {colorPalettes.map(palette => (
                    <option key={palette} value={palette} className="bg-slate-800">{palette}</option>
                  ))}
                </select>
              </div>

              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-300 mb-2">Visual Style</label>
                <select
                  value={options.visualStyle}
                  onChange={(e) => handleOptionChange('visualStyle', e.target.value)}
                  className="w-full px-4 py-2 bg-white/20 border border-white/30 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                >
                  <option value="">Select visual style...</option>
                  {visualStyles.map(style => (
                    <option key={style} value={style} className="bg-slate-800">{style}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Genre</label>
                <select
                  value={options.genre}
                  onChange={(e) => handleOptionChange('genre', e.target.value)}
                  className="w-full px-4 py-2 bg-white/20 border border-white/30 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                >
                  <option value="">Select genre...</option>
                  {genres.map(genre => (
                    <option key={genre} value={genre} className="bg-slate-800">{genre}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Custom Additions */}
            <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 shadow-xl">
              <h2 className="text-2xl font-bold text-white mb-4">Custom Additions</h2>
              <textarea
                value={customAdditions}
                onChange={(e) => setCustomAdditions(e.target.value)}
                placeholder="Add any custom descriptive elements or specific details..."
                className="w-full px-4 py-2 bg-white/20 border border-white/30 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 min-h-[100px]"
              />
            </div>
          </div>

          {/* Output Panel */}
          <div className="lg:col-span-1 space-y-4">
            <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 shadow-xl sticky top-4">
              <h2 className="text-2xl font-bold text-white mb-4">Generated Prompt</h2>

              <div className="bg-black/30 rounded-lg p-4 mb-4 min-h-[300px] max-h-[500px] overflow-y-auto">
                <p className="text-white text-sm leading-relaxed whitespace-pre-wrap">
                  {generatedPrompt || 'Start filling in the fields to generate your prompt...'}
                </p>
              </div>

              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-300 mb-2">Character Count: {generatedPrompt.length}</label>
                <div className="w-full bg-gray-700 rounded-full h-2">
                  <div
                    className={`h-2 rounded-full transition-all ${
                      generatedPrompt.length > 800 ? 'bg-red-500' :
                      generatedPrompt.length > 500 ? 'bg-yellow-500' :
                      'bg-green-500'
                    }`}
                    style={{ width: `${Math.min((generatedPrompt.length / 800) * 100, 100)}%` }}
                  />
                </div>
                <p className="text-xs text-gray-400 mt-1">Optimal: 200-500 characters</p>
              </div>

              <div className="space-y-2 mb-4">
                <button
                  onClick={copyToClipboard}
                  disabled={!generatedPrompt}
                  className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-bold py-3 px-6 rounded-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Copy Prompt
                </button>
                <button
                  onClick={loadRandomExample}
                  className="w-full bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white font-bold py-3 px-6 rounded-lg transition-all"
                >
                  Load Random Example
                </button>
                <button
                  onClick={resetAll}
                  className="w-full bg-gradient-to-r from-gray-600 to-gray-700 hover:from-gray-700 hover:to-gray-800 text-white font-bold py-3 px-6 rounded-lg transition-all"
                >
                  Reset All
                </button>
              </div>

              <div className="border-t border-white/20 pt-4">
                <h3 className="text-lg font-bold text-white mb-2">Negative Prompt</h3>
                <div className="bg-black/30 rounded-lg p-3 mb-2">
                  <p className="text-white text-xs">{negativePrompt}</p>
                </div>
                <button
                  onClick={copyNegativePrompt}
                  className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded-lg transition-all text-sm"
                >
                  Copy Negative Prompt
                </button>
              </div>

              <div className="border-t border-white/20 pt-4 mt-4">
                <h3 className="text-lg font-bold text-white mb-2">Tips</h3>
                <ul className="text-xs text-gray-300 space-y-1 list-disc list-inside">
                  <li>Use present-tense verbs for actions</li>
                  <li>Be specific with measurements and details</li>
                  <li>Flow descriptions naturally with connectors</li>
                  <li>Describe what the camera sees, not intentions</li>
                  <li>Keep prompts under 200 words for best results</li>
                  <li>Enable "Enhance Prompt" for automatic optimization</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        <footer className="text-center text-gray-400 text-sm mt-8">
          <p>Built for LTX-2 AI Video Generation | Research-based prompt engineering tool</p>
          <p className="mt-2">Mode: {mode === 'pro' ? 'Pro (Balanced Performance)' : 'Fast (Extreme Speed)'} | Enhance: {enhancePrompt ? 'Enabled' : 'Disabled'}</p>
        </footer>
      </div>
    </main>
  )
}
