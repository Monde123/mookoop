# Contributing to mookoop

Thank you for your interest in **mookoop**! This open-source project provides developers and designers worldwide with a free, private, client-first studio to design official App Store screenshots and Google Play Feature Graphic banners without external cloud dependencies.

---

## 🛠️ Local Development

### Prerequisites
- **Node.js** >= 20.9.0 (or **Bun** >= 1.2)
- **Git**
- Google Chrome or Chromium (for Playwright e2e verification and motion rendering)

### Setup
```bash
# Clone the repository
git clone https://github.com/Monde123/mookoop.git
cd mookoop

# Install dependencies
npm install   # or bun install

# Start the local development server
npm run dev   # or bun dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser to start editing.

---

## 🧪 Tests & Quality Gates

Before submitting a Pull Request, verify that all automated checks pass locally:

1. **TypeScript Typecheck**:
   ```bash
   npm run typecheck
   ```

2. **Production Build**:
   ```bash
   npm run build
   ```

3. **End-to-End Test Suite**:
   ```bash
   npm run test:e2e
   ```

---

## 📝 Commit Conventions

We follow the **Conventional Commits** specification:
- `feat(...)`: A new user-facing feature or capability
- `fix(...)`: A bug fix
- `docs(...)`: Documentation updates or additions
- `refactor(...)`: Code refactoring without behavioral changes
- `test(...)`: Adding or updating test suites
- `chore(...)`: Tooling, dependencies, or maintenance changes

Examples:
```bash
feat(brand): add official vector logo and brand mark
fix(export): resolve slide duplication in zip generation
docs(readme): add interactive demo preview and badges
```

---

## 🤝 Pull Request (PR) Workflow

1. Fork the repository and create a descriptive feature branch:
   ```bash
   git checkout -b feature/your-feature-name
   ```
2. Implement your changes using clean, atomic commits.
3. Validate `npm run typecheck` and `npm run build`.
4. Open a Pull Request targeting the `main` branch with a clear summary of your enhancements or fixes.

---

## 📜 Licensing Notice

By contributing to **mookoop**, you agree that your contributions will be licensed under the project's [PolyForm Noncommercial License 1.0.0](LICENSE.md), ensuring that end users retain full commercial freedom over their generated mockups while protecting the software from unauthorized commercial SaaS duplication.
