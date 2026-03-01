figma.showUI(__html__, { width: 240, height: 128, themeColors: true });

figma.ui.onmessage = async msg => {
  if (msg.type === 'fill-frame') {
    const selection = figma.currentPage.selection;
    if (selection.length !== 1 || selection[0].type !== 'FRAME') {
      figma.notify('Please select one frame');
      return;
    }

    const frame = selection[0];
    const rect = figma.createRectangle();

    // Remove autolayout from the frame if it's applied
    if (frame.layoutMode!='NONE') {
      frame.layoutMode = 'NONE';
    }

    // Record properties from the frame
    rect.resize(frame.width, frame.height);
    rect.x = 0;
    rect.y = 0;
    rect.fills = frame.fills;
    rect.strokes = frame.strokes;
    //rect.strokeWeight = frame.strokeWeight;
    rect.strokeAlign = frame.strokeAlign;
    rect.strokeBottomWeight = frame.strokeBottomWeight;
    rect.strokeLeftWeight = frame.strokeLeftWeight;
    rect.strokeRightWeight = frame.strokeRightWeight;
    rect.strokeTopWeight = frame.strokeTopWeight;
    rect.strokeCap = frame.strokeCap;
    rect.strokeJoin = frame.strokeJoin;
    rect.effects = frame.effects;
    rect.cornerRadius = frame.cornerRadius;
    rect.opacity = frame.opacity;
    rect.blendMode = frame.blendMode;

    // Reset frame properties to default system values if the break frame checkbox is off
    if (!msg.breakFrame) {
      frame.fills = [];
      frame.strokes = [];
//      frame.strokeWeight = 1;
//      frame.strokeAlign = 'CENTER';
//      frame.strokeCap = 'NONE';
//      frame.strokeJoin = 'MITER';
      frame.effects = [];
      frame.cornerRadius = 0;
      frame.opacity = 1;
      frame.blendMode = 'PASS_THROUGH';
    }

    try {
      frame.appendChild(rect);
      frame.insertChild(0, rect); // Move the rectangle to the bottom
    } catch (error: any) {
      figma.notify('Error appending child: ' + error.message);
    }

    // Rename the rectangle
    let rectName = frame.name;
    if (msg.appendText) {
      rectName += msg.appendText; // Remove space before appending text
    }
    rect.name = rectName;

    // Break the original frame if the checkbox is checked
    if (msg.breakFrame) {
      const frameName = frame.name;
      const parent = frame.parent;

      if (msg.group && parent) {
        try {
          // Wrap the frame in a group first — this preserves its slot
          // in any parent auto-layout, so ungrouping the frame releases
          // children into the group instead of the auto-layout parent
          const frameIndex = parent.children.indexOf(frame);
          const wrapper = figma.group([frame], parent, frameIndex);
          wrapper.name = frameName;

          // Now ungroup the frame safely inside the wrapper
          figma.ungroup(frame);

          figma.currentPage.selection = [wrapper];
          figma.notify('Frame converted to group');
        } catch (error: any) {
          figma.notify('Error creating group: ' + error.message);
        }
      } else {
        figma.ungroup(frame);
        figma.notify('Frame ungrouped');
      }
    } else {
      figma.notify('Rectangle created');
    }
  }
};
