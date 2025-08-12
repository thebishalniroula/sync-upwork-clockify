# Upwork to Clockify Sync

This tool helps you sync time entries from Upwork CSV reports to Clockify.

## Setup

### 1. Install dependencies

```bash
npm install
```

### 2. Get your Clockify API key

1. Go to [Clockify Settings](https://clockify.me/user/settings)
2. Navigate to the "API" section
3. Copy your API key

### 3. Set your API key

**Option A: Create a .env file (recommended)**

```bash
# Create a .env file in the project root
echo "CLOCKIFY_API_KEY=your_actual_api_key_here" > .env
```

**Option B: Set environment variable for current session**

```bash
export CLOCKIFY_API_KEY="your_actual_api_key_here"
```

**Option C: Set inline when running**

```bash
CLOCKIFY_API_KEY="your_actual_api_key_here" npm start
```

## Usage

1. Download a weekly summary CSV from Upwork
2. Place the CSV file in the project directory
3. Run the application:
   ```bash
   npm start
   ```
4. Follow the prompts to select workspace and project
5. Select your CSV file when prompted

## Features

- 🔍 Automatic workspace and project detection
- 📊 CSV parsing with validation
- ⏰ Time entry creation with proper start/end times
- 🏷️ Automatic tagging and project assignment
- ✅ Error handling and progress feedback

## Requirements

- Node.js 16+ (supports ES modules)
- Clockify API key
- Upwork weekly summary CSV file
