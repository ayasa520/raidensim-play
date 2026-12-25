# 照片建模资源

资源随项目保存。浏览器通过所在站点的静态目录加载，照片和选区只在浏览器内存中处理。游戏本地排行榜仍可按游戏设置保留作品截图。首次安装和重新部署需复制整个 `public/local-photo/`，运行时不需要外网、服务端推理或 API 密钥。

## 模型与许可

- [Depth Anything V2 Small](https://github.com/DepthAnything/Depth-Anything-V2) 使用 [ONNX Q8 导出](https://huggingface.co/onnx-community/depth-anything-v2-small/tree/4472b7362082ad9968fee890ca0f1e5aca36b93d/onnx) 的 `model_quantized.onnx`，在本地改名为 `depth-v2-small-q8.onnx`，约 27.3 MB。[Apache 2.0](depth-license.txt) 适用于此 Small 版本。前景相对深度仅提供表面形状和弯曲线索，背面由轮廓估计。
- [TripoSR](https://github.com/VAST-AI-Research/TripoSR) 使用 [浏览器端 ONNX Q8 导出](https://huggingface.co/cgb/triposr-onnx-webgpu/tree/6f63d20348a169e9a2f04bdd8c520816dd3200e0)。文件为 `triplane_q8.onnx`、`triplane_q8.onnx.data`、`decoder.onnx`，合计约 485 MB。TripoSR 使用 [MIT 许可](triposr-license.txt)，内置的 [DINO 图像编码器](https://github.com/facebookresearch/dino) 使用 [Apache 2.0](dino-license.txt)。完整模式估计三维密度及颜色，照片中不可见的部分可能有误。
- [ONNX Runtime Web](https://www.npmjs.com/package/onnxruntime-web/v/1.31.1) 的 `ort.*.min.mjs` 与 `ort-wasm-simd-threaded*` 来自 1.31.1 版 npm 包的 dist 目录，包含 [MIT 许可](ort-license.txt) 及[第三方声明](ort-thirdpartynotices.txt)。本项目仅使用单线程 WASM，完整重建优先使用 WebGPU 硬件适配器。
- [MediaPipe Tasks Vision](https://developers.google.com/edge/mediapipe/solutions/vision/interactive_segmenter/web_js) 的 `vision_bundle.mjs`、`wasm/` 来自 0.10.21 版。交互式分割使用 [MagicTouch Float32 v1](https://storage.googleapis.com/mediapipe-models/interactive_segmenter/magic_touch/float32/1/magic_touch.tflite)，见[模型说明](https://huggingface.co/litert-community/MediaPipe-InteractiveSegmenter-MagicTouch)及 [Apache 2.0](LICENSE.txt)。
- 网格封口、简化、切割使用项目已有依赖 [Manifold 4](https://github.com/elalish/manifold)。它的 WASM 通过 Vite 本地打包。

## 检查和恢复

在项目根目录运行 `python3 scripts/photo-models.py` 可按 [SHA256SUMS](SHA256SUMS) 离线校验运行时和模型。若缺少模型权重，执行 `python3 scripts/photo-models.py --fetch-missing` 可从以上公开来源下载缺失权重并核验，不覆盖现有文件。若缺少运行时，按上述 npm 版本恢复对应文件即可。

## 性能与后备路径

- 选择照片后先取前景，再在工作线程里估计深度。透明底图保留原遮罩。简单背景按边缘颜色分离，其余图片按中心主体分割，支持重新点选和画笔修整。
- 完整重建只在点击“完整 3D”后加载。手机或浏览器报告内存不超过 4 GB 时默认只使用轻量路径。运行时可随时停止完整重建或关闭窗口。页面隐藏时在推理阶段和解码批次间暂停，正在运行的单次推理须先结束。
- 推理资源不可用时，根据选区边界求解曲面的厚度，再生成封闭的正背面。无法自动分离时会提示手动选择，不会直接把整张照片切成长方体。
- 本项目测试用实拍照片为 [alquibar 的茶壶](https://commons.wikimedia.org/wiki/File:Tea-teapot-cup-ceramic-kettle-drink-617935-pxhere.jpg) 和 [Eunice Ameh 的苹果](https://commons.wikimedia.org/wiki/File:Apple_fruit_in_illorin.jpg)，均标注为 CC0。测试照片不随应用分发。
