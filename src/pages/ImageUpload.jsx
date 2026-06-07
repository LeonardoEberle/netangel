// KAN-6 — Upload de Imagens + KAN-4 — Processamento de OCR
import { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { createWorker } from 'tesseract.js';
import { analyzeText } from '../utils/analyzeText';
import './AnalyzerPage.css';
import './ImageUpload.css';

const MAX_SIZE_MB = 5;
const ALLOWED_TYPES = ['image/jpeg', 'image/png'];

export default function ImageUpload() {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [ocrText, setOcrText] = useState('');
  const [loading, setLoading] = useState(false);
  const [ocrProgress, setOcrProgress] = useState(0);
  const [ocrDone, setOcrDone] = useState(false);
  const [error, setError] = useState('');
  const [dragOver, setDragOver] = useState(false);
  const inputRef = useRef(null);
  const navigate = useNavigate();

  function handleFile(selected) {
    setError('');
    setOcrDone(false);
    setOcrText('');

    if (!selected) return;

    if (!ALLOWED_TYPES.includes(selected.type)) {
      setError('Formato não suportado. Use JPG ou PNG.');
      return;
    }

    if (selected.size > MAX_SIZE_MB * 1024 * 1024) {
      setError(`Arquivo muito grande. Limite: ${MAX_SIZE_MB}MB.`);
      return;
    }

    setFile(selected);
    setPreview(URL.createObjectURL(selected));
  }

  function handleInputChange(e) {
    handleFile(e.target.files[0]);
  }

  function handleDrop(e) {
    e.preventDefault();
    setDragOver(false);
    handleFile(e.dataTransfer.files[0]);
  }

  function handleDragOver(e) {
    e.preventDefault();
    setDragOver(true);
  }

  function handleDragLeave() {
    setDragOver(false);
  }

  function handleRemove() {
    setFile(null);
    setPreview(null);
    setOcrText('');
    setOcrDone(false);
    setError('');
    if (inputRef.current) inputRef.current.value = '';
  }

  // OCR real com Tesseract.js
  async function handleExtractText() {
    if (!file) {
      setError('Selecione uma imagem primeiro.');
      return;
    }
    setLoading(true);
    setOcrProgress(0);
    setError('');

    try {
      const worker = await createWorker('por+eng', 1, {
        logger: m => {
          if (m.status === 'recognizing text') {
            setOcrProgress(Math.round(m.progress * 100));
          }
        }
      });

      const { data: { text } } = await worker.recognize(file);
      await worker.terminate();

      const cleaned = text.trim();
      setOcrText(cleaned);
      setOcrDone(true);

      if (!cleaned) {
        setError('Não foi possível extrair texto desta imagem. Tente uma imagem com texto mais nítido.');
      }
    } catch (err) {
      setError('Erro ao processar a imagem. Tente novamente.');
      console.error(err);
    } finally {
      setLoading(false);
      setOcrProgress(0);
    }
  }

  function handleAnalyze(e) {
    e.preventDefault();
    const trimmed = ocrText.trim();
    if (!trimmed) {
      setError('O texto extraído está vazio. Edite o campo com o conteúdo da imagem.');
      return;
    }
    const result = analyzeText(trimmed);
    navigate('/resultado', {
      state: {
        type: 'imagem',
        input: trimmed,
        fileName: file?.name,
        result
      }
    });
  }

  return (
    <main className="analyzer-page">
      <div className="analyzer-card">
        <div className="analyzer-header">
          <span className="analyzer-icon" aria-hidden="true">🖼️</span>
          <h1>Análise de Imagem</h1>
          <p>Envie um print de tela (JPG ou PNG). O sistema extrai o texto e verifica padrões de golpe.</p>
        </div>

        {/* Drop zone */}
        {!file ? (
          <div
            className={`drop-zone ${dragOver ? 'drag-active' : ''}`}
            onDrop={handleDrop}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onClick={() => inputRef.current?.click()}
            role="button"
            tabIndex={0}
            aria-label="Clique ou arraste uma imagem para fazer upload"
            onKeyDown={e => e.key === 'Enter' && inputRef.current?.click()}
          >
            <span className="drop-icon" aria-hidden="true">📁</span>
            <p><strong>Clique para selecionar</strong> ou arraste uma imagem aqui</p>
            <p className="drop-hint">JPG, PNG — máx. {MAX_SIZE_MB}MB</p>
            <input
              ref={inputRef}
              type="file"
              accept="image/jpeg,image/png"
              onChange={handleInputChange}
              className="visually-hidden"
              aria-hidden="true"
              tabIndex={-1}
            />
          </div>
        ) : (
          <div className="image-preview-section">
            <div className="image-preview-wrap">
              <img
                src={preview}
                alt="Preview da imagem enviada"
                className="image-preview"
              />
              <button
                type="button"
                className="remove-btn"
                onClick={handleRemove}
                aria-label="Remover imagem"
              >
                ✕
              </button>
            </div>
            <p className="file-name">{file.name} — {(file.size / 1024).toFixed(0)}KB</p>
          </div>
        )}

        {error && (
          <p className="form-error" role="alert">{error}</p>
        )}

        {/* Etapa de OCR */}
        {file && !ocrDone && (
          <div className="ocr-extract-section">
            <button
              type="button"
              className="btn btn-primary"
              onClick={handleExtractText}
              disabled={loading}
              aria-busy={loading}
            >
              {loading ? (
                <><span className="spinner" aria-hidden="true" /> Extraindo texto... {ocrProgress > 0 ? `${ocrProgress}%` : ''}</>
              ) : 'Extrair texto da imagem'}
            </button>
            {loading && ocrProgress > 0 && (
              <div className="ocr-progress-bar" role="progressbar" aria-valuenow={ocrProgress} aria-valuemin={0} aria-valuemax={100}>
                <div className="ocr-progress-fill" style={{ width: `${ocrProgress}%` }} />
              </div>
            )}
          </div>
        )}

        {/* Texto extraído + análise */}
        {ocrDone && (
          <form onSubmit={handleAnalyze} className="analyzer-form">
            <label htmlFor="ocr-text" className="form-label">
              Texto extraído da imagem
              <span className="form-hint-inline"> (edite se necessário)</span>
            </label>
            <textarea
              id="ocr-text"
              className="form-textarea"
              value={ocrText}
              onChange={e => setOcrText(e.target.value)}
              rows={6}
              placeholder="O texto extraído aparecerá aqui. Você pode editá-lo antes de analisar..."
              aria-describedby="ocr-hint"
            />
            <p id="ocr-hint" className="form-hint">
              Revise o texto antes de analisar. A precisão do OCR pode variar conforme a qualidade da imagem.
            </p>
            <button type="submit" className="btn btn-primary" disabled={!ocrText.trim()}>
              Analisar texto
            </button>
          </form>
        )}

        <div className="analyzer-tips">
          <h2>Dicas para melhor resultado</h2>
          <ul>
            <li>📸 Use prints com boa resolução</li>
            <li>🔤 Texto claro e sem muita distorção é mais fácil de extrair</li>
            <li>✏️ Você pode corrigir o texto extraído antes de analisar</li>
          </ul>
        </div>
      </div>
    </main>
  );
}
