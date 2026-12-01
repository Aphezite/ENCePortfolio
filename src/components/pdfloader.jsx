

import {useEffect,useId,useRef} from "react";
import { DsPdfViewer } from '@mescius/dspdfviewer';

function PDFLoader({fileName, className=""}) {

    const containerRef = useRef(null);
    useEffect(() => {
        if (!containerRef.current) {
            console.error('Viewer container element not found');
            return;
        }
        let viewer = null;

        try {
            viewer = new DsPdfViewer(containerRef.current, {
                workerSrc: '/dspdfviewer.worker.js',
                restoreViewStateOnLoad: false,
            });
            viewer.toolbarLayout.viewer.default = [];
            //viewer.addDefaultPanels();
            viewer.open(`./docs/${fileName}`).catch(err => console.error('Open failed:', err));
        } catch (error) {
            console.error('Failed to initialize DsPdfdViewer: ', error);
        }

        return () => {
            if (viewer) {
                viewer.dispose();
            }
        };

    }, [fileName]);

    return <div id="viewer" ref={containerRef} className={`relative ${className}`} style={{ width:'100%', height: '100%', background: "transparent", overflow: "hidden"}}></div>;


}

export default PDFLoader;