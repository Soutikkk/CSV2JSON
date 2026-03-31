from flask import Flask, render_template, request, jsonify
import csv
import json
import io

app = Flask(__name__)

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/convert', methods=['POST'])
def convert():
    if 'file' not in request.files:
        return jsonify({'error': 'No file part'}), 400
    
    file = request.files['file']
    
    if file.filename == '':
        return jsonify({'error': 'No selected file'}), 400
    
    if file and file.filename.endswith('.csv'):
        try:
            # Read CSV data
            stream = io.StringIO(file.stream.read().decode("UTF8"), newline=None)
            csv_reader = csv.DictReader(stream)
            
            # Convert to list of dictionaries
            data = [row for row in csv_reader]
            
            # Return JSON response
            return jsonify({'success': True, 'data': data})
        except Exception as e:
            return jsonify({'error': f'Error processing file: {str(e)}'}), 500
    else:
        return jsonify({'error': 'Please upload a valid CSV file'}), 400

if __name__ == '__main__':
    app.run(debug=True, port=5000)
