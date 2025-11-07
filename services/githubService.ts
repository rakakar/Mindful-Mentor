
const GITHUB_API_BASE = 'https://api.github.com';

export interface GithubFile {
    name: string;
    path: string;
    sha: string;
    size: number;
    type: 'file' | 'dir';
    html_url: string;
    download_url: string | null;
}

export const fetchRepoContents = async (repoPath: string, filePath: string = ''): Promise<GithubFile[]> => {
    const url = `${GITHUB_API_BASE}/repos/${repoPath}/contents/${filePath}`;
    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`GitHub API responded with ${response.status}`);
        }
        const data: GithubFile[] = await response.json();
        // Sort with directories first
        return data.sort((a, b) => {
            if (a.type === 'dir' && b.type !== 'dir') return -1;
            if (a.type !== 'dir' && b.type === 'dir') return 1;
            return a.name.localeCompare(b.name);
        });
    } catch (error) {
        console.error(`Failed to fetch repo contents for ${repoPath}/${filePath}:`, error);
        throw error; // Re-throw to be handled by the caller
    }
};

export const fetchFileContent = async (repoPath: string, filePath: string): Promise<string> => {
    const url = `${GITHUB_API_BASE}/repos/${repoPath}/contents/${filePath}`;
    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`GitHub API responded with ${response.status}`);
        }
        const data = await response.json();
        if (data.encoding !== 'base64') {
            throw new Error(`Unsupported encoding: ${data.encoding}`);
        }
        // Decode base64 content
        return atob(data.content);
    } catch (error) {
        console.error(`Failed to fetch file content for ${repoPath}/${filePath}:`, error);
        throw error;
    }
};
