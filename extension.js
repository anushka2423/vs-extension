const vscode = require('vscode');
const path = require('path');
const { exec } = require('child_process');
const os = require('os');

function playMeawOnError(context) {
	const soundPath = path.join(context.extensionPath, 'media', 'meka-ladle.mp3');
	if (os.platform() === 'darwin') {
		exec('afplay ' + JSON.stringify(soundPath), () => {});
	} else {
		vscode.commands.executeCommand('mai-ka-ladle.playMeaw');
	}
}

function activate(context) {
	vscode.window.showInformationMessage('Mai Ka Ladle is loaded! Use Cmd+Alt+M or Command Palette: "Play Meaw Sound". Meaw plays when a terminal command fails.');

	const playedForTerminals = new Set();
	// Fast poll: catch exit status before terminal is removed from list
	const pollInterval = setInterval(() => {
		for (const terminal of vscode.window.terminals) {
			const status = terminal.exitStatus;
			if (status && status.code !== 0 && !playedForTerminals.has(terminal)) {
				playedForTerminals.add(terminal);
				playMeawOnError(context);
			}
		}
	}, 200);
	context.subscriptions.push({ dispose: () => clearInterval(pollInterval) });
	// When terminal closes, check exitStatus (in case poll missed it)
	const closeListener = vscode.window.onDidCloseTerminal?.((terminal) => {
		if (playedForTerminals.has(terminal)) return;
		const status = terminal.exitStatus;
		if (status && status.code !== 0) {
			playedForTerminals.add(terminal);
			playMeawOnError(context);
		}
	});
	if (closeListener) context.subscriptions.push(closeListener);

	const disposable = vscode.commands.registerCommand('mai-ka-ladle.playMeaw', function () {
		try {
			const mediaDir = vscode.Uri.file(path.join(context.extensionPath, 'media'));
			const panel = vscode.window.createWebviewPanel(
				'meawSound',
				'Meaw',
				vscode.ViewColumn.One,
				{
					enableScripts: true,
					localResourceRoots: [mediaDir]
				}
			);

			const soundPath = vscode.Uri.file(
				path.join(context.extensionPath, 'media', 'meka-ladle.mp3')
			);
			const soundUri = panel.webview.asWebviewUri(soundPath);

			panel.webview.html = `
				<!DOCTYPE html>
				<html>
				<head><meta charset="utf-8"><title>Meaw</title></head>
				<body style="display:flex;justify-content:center;align-items:center;min-height:100vh;margin:0;font-family:system-ui;">
					<button id="play" style="font-size:1.2rem;padding:12px 24px;cursor:pointer;">🔊 Play Meaw</button>
					<audio id="audio" src="${soundUri}" type="audio/mpeg"></audio>
					<script>
						var vscode = typeof acquireVsCodeApi !== 'undefined' ? acquireVsCodeApi() : null;
						document.getElementById('play').onclick = function() {
							var a = document.getElementById('audio');
							a.play();
							a.onended = function() { if (vscode) vscode.postMessage({ done: true }); };
						};
					</script>
				</body>
				</html>
			`;

			panel.webview.onDidReceiveMessage(msg => {
				if (msg.done) panel.dispose();
			});
		} catch (err) {
			vscode.window.showErrorMessage('Mai Ka Ladle: ' + err.message);
		}
	});

	context.subscriptions.push(disposable);
}

function deactivate() {}

module.exports = { activate, deactivate };
