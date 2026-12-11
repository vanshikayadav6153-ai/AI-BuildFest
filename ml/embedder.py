from sentence_transformers import SentenceTransformer

_model = None


def _load():
    global _model
    if _model is None:
        _model = SentenceTransformer("all-MiniLM-L6-v2")
    return _model


class Embedder:
    def __init__(self):
        self.cache = {}

    def fit(self, texts):
        return self

    def transform(self, texts):
        new = list(dict.fromkeys(t for t in texts if t not in self.cache))
        if new:
            self.cache.update(zip(new, _load().encode(new, normalize_embeddings=True)))
        return [self.cache[t] for t in texts]

    def __getstate__(self):
        return {}

    def __setstate__(self, state):
        self.cache = {}